import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { defaultData, makeId, type AppData, type CollectionKey } from "@/data";
import { supabase } from "@/lib/supabase";

type DataContextType = {
    data: AppData;
    loading: boolean;
    error: string | null;
    clearError: () => void;
    migrateLegacy: () => Promise<boolean>;
    add: (collection: CollectionKey, item: Record<string, unknown>) => Promise<void>;
    update: (collection: CollectionKey, id: string, item: Record<string, unknown>) => Promise<void>;
    remove: (collection: CollectionKey, id: string) => Promise<void>;
    reset: () => Promise<void>;
};

const DataContext = createContext<DataContextType | null>(null);
const STORAGE_KEY = "lgs-admin-data";
const LEGACY_STORAGE_KEY = STORAGE_KEY;
const EVENT_DATA_VERSION_KEY = "lgs-event-data-version";
const EVENT_DATA_VERSION = "3";

const UNWANTED_MEMBER_NAMES = new Set([
    "james mwangi",
    "sofia martinez",
    "emma novak",
]);

function isRecordArray(value: unknown): value is Record<string, unknown>[] {
    return Array.isArray(value) && value.every(
        (item) => item !== null && typeof item === "object" && !Array.isArray(item)
    );
}

function normalizeData(savedCollections: Record<string, unknown>): AppData {
    const restored = { ...defaultData };
    const seededFellowIds = new Set(
        defaultData.members
            .filter((member) => member.group === "Fellows")
            .map((member) => member.id)
    );

    for (const key of Object.keys(defaultData) as CollectionKey[]) {
        const saved = savedCollections[key];
        if (isRecordArray(saved)) {
            (restored as unknown as Record<string, unknown[]>)[key] = saved;
        }
    }

    const defaultSpeakers = defaultData.members.filter((member) => member.group === "Our Speakers");
    const defaultSpeakerNames = new Set(
        defaultSpeakers.map((member) => member.name.trim().toLowerCase())
    );
    const members = restored.members
        .filter((member) => {
            const name = member.name.trim().toLowerCase();
            return !UNWANTED_MEMBER_NAMES.has(name) && !defaultSpeakerNames.has(name);
        })
        .map((member) => {
            const group = ["Alumni", "LGS Mentors"].includes(member.group as string)
                ? "Our Speakers"
                : member.group;
            return {
                ...member,
                group,
                ...(member.group === "Fellows" && !member.cohort && seededFellowIds.has(member.id)
                    ? { cohort: "Future Skills Fellowship - July 2026" }
                    : {}),
            };
        });

    const memberIds = new Set(members.map((member) => member.id));
    restored.members = [
        ...members,
        ...defaultSpeakers.filter((speaker) => !memberIds.has(speaker.id)),
    ];

    return restored;
}

function loadLocalData(): AppData {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return normalizeData({});

        const parsed: unknown = JSON.parse(saved);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            return normalizeData({});
        }
        return normalizeData(parsed as Record<string, unknown>);
    } catch {
        return normalizeData({});
    }
}

async function makeAssetUrlsPortable(value: unknown): Promise<unknown> {
    if (typeof value === "string" && value.startsWith("/src/assets/")) {
        const response = await fetch(value);
        if (!response.ok) {
            throw new Error(`Could not prepare image for shared storage: ${value}`);
        }
        const blob = await response.blob();
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => typeof reader.result === "string"
                ? resolve(reader.result)
                : reject(new Error("Could not encode an image for shared storage."));
            reader.onerror = () => reject(new Error("Could not encode an image for shared storage."));
            reader.readAsDataURL(blob);
        });
    }

    if (Array.isArray(value)) {
        return Promise.all(value.map(makeAssetUrlsPortable));
    }

    if (value !== null && typeof value === "object") {
        const entries = await Promise.all(
            Object.entries(value).map(async ([key, item]) => [key, await makeAssetUrlsPortable(item)] as const)
        );
        return Object.fromEntries(entries);
    }

    return value;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [data, setData] = useState<AppData>(loadLocalData);
    const [loading, setLoading] = useState(Boolean(supabase));
    const [error, setError] = useState<string | null>(null);
    const dataRef = useRef(data);
    dataRef.current = data;

    useEffect(() => {
        const client = supabase;
        if (!client) {
            setLoading(false);
            return;
        }

        let cancelled = false;
        const load = async () => {
            try {
                const { data: rows, error: loadError } = await client
                    .from("site_content")
                    .select("id, payload");

                if (cancelled) return;
                if (loadError) throw loadError;

                const savedCollections: Record<string, unknown> = {};
                for (const row of rows ?? []) {
                    savedCollections[row.id] = row.payload;
                }
                const next = normalizeData(savedCollections);
                dataRef.current = next;
                setData(next);
                setError(null);
            } catch (loadError) {
                const message = loadError instanceof Error ? loadError.message : String(loadError);
                setError(`Could not load shared content: ${message}`);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        void load();
        return () => {
            cancelled = true;
        };
    }, []);

    const persistCollection = useCallback(async (collection: CollectionKey, next: AppData) => {
        const normalized = normalizeData(next as unknown as Record<string, unknown>);
        const payload = normalized[collection];

        if (supabase) {
            try {
                const portablePayload = await makeAssetUrlsPortable(payload);
                const { error: saveError } = await supabase
                    .from("site_content")
                    .upsert({ id: collection, payload: portablePayload });
                if (saveError) throw saveError;
            } catch (saveError) {
                const message = saveError instanceof Error ? saveError.message : String(saveError);
                setError(`Could not save ${collection}: ${message}`);
                throw saveError;
            }
        } else {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
                localStorage.setItem(EVENT_DATA_VERSION_KEY, EVENT_DATA_VERSION);
            } catch (storageError) {
                const message = storageError instanceof Error ? storageError.message : String(storageError);
                setError(`Could not save ${collection} in this browser: ${message}`);
                throw storageError;
            }
        }

        dataRef.current = normalized;
        setData(normalized);
        setError(null);
    }, []);

    const migrateLegacy = useCallback(async () => {
        const client = supabase;
        if (!client) return false;

        const { data: rows, error: queryError } = await client
            .from("site_content")
            .select("id")
            .limit(1);
        if (queryError) {
            setError(`Could not check for existing shared content: ${queryError.message}`);
            throw queryError;
        }
        if (rows?.length) return false;

        let saved: string | null;
        try {
            saved = localStorage.getItem(LEGACY_STORAGE_KEY);
        } catch (storageError) {
            const message = storageError instanceof Error ? storageError.message : String(storageError);
            setError(`Could not access existing browser content: ${message}`);
            throw storageError;
        }
        if (!saved) return false;

        let parsed: unknown;
        try {
            parsed = JSON.parse(saved);
        } catch {
            const message = "Existing browser content could not be imported because its saved data is invalid.";
            setError(message);
            throw new Error(message);
        }
        if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
            const message = "Existing browser content could not be imported because its saved data has an invalid format.";
            setError(message);
            throw new Error(message);
        }

        const legacyData = normalizeData(parsed as Record<string, unknown>);
        try {
            for (const collection of Object.keys(defaultData) as CollectionKey[]) {
                const payload = await makeAssetUrlsPortable(legacyData[collection]);
                const { error: saveError } = await client
                    .from("site_content")
                    .upsert({ id: collection, payload });
                if (saveError) throw saveError;
            }
        } catch (saveError) {
            const message = saveError instanceof Error ? saveError.message : String(saveError);
            setError(`Could not import existing browser content: ${message}`);
            throw saveError;
        }

        dataRef.current = legacyData;
        setData(legacyData);
        try {
            localStorage.removeItem(LEGACY_STORAGE_KEY);
        } catch (storageError) {
            const message = storageError instanceof Error ? storageError.message : String(storageError);
            setError(`Imported shared content, but could not clear the old browser copy: ${message}`);
            throw storageError;
        }
        setError(null);
        return true;
    }, []);

    const add = useCallback(async (collection: CollectionKey, item: Record<string, unknown>) => {
        if (collection === "members") {
            const name = typeof item.name === "string" ? item.name.trim().toLowerCase() : "";
            if (UNWANTED_MEMBER_NAMES.has(name)) return;
        }

        const current = dataRef.current;
        const records = current[collection] as unknown as Record<string, unknown>[];
        const next = {
            ...current,
            [collection]: [...records, { ...item, id: makeId() }],
        } as AppData;
        await persistCollection(collection, next);
    }, [persistCollection]);

    const update = useCallback(async (
        collection: CollectionKey,
        id: string,
        item: Record<string, unknown>
    ) => {
        const current = dataRef.current;
        const records = current[collection] as unknown as Record<string, unknown>[];
        if (collection === "members" && typeof item.name === "string" &&
            UNWANTED_MEMBER_NAMES.has(item.name.trim().toLowerCase())) {
            const next = {
                ...current,
                members: records.filter((record) => record.id !== id),
            } as AppData;
            await persistCollection(collection, next);
            return;
        }

        const next = {
            ...current,
            [collection]: records.map((record) =>
                record.id === id ? { ...record, ...item } : record
            ),
        } as AppData;
        await persistCollection(collection, next);
    }, [persistCollection]);

    const remove = useCallback(async (collection: CollectionKey, id: string) => {
        const current = dataRef.current;
        const records = current[collection] as unknown as Record<string, unknown>[];
        const next = {
            ...current,
            [collection]: records.filter((record) => record.id !== id),
        } as AppData;
        await persistCollection(collection, next);
    }, [persistCollection]);

    const reset = useCallback(async () => {
        const restored = normalizeData({});
        if (supabase) {
            try {
                for (const collection of Object.keys(defaultData) as CollectionKey[]) {
                    const payload = await makeAssetUrlsPortable(restored[collection]);
                    const { error: resetError } = await supabase
                        .from("site_content")
                        .upsert({ id: collection, payload });
                    if (resetError) throw resetError;
                }
            } catch (resetError) {
                const message = resetError instanceof Error ? resetError.message : String(resetError);
                setError(`Could not reset shared content: ${message}`);
                throw resetError;
            }
        } else {
            try {
                localStorage.removeItem(STORAGE_KEY);
                localStorage.setItem(EVENT_DATA_VERSION_KEY, EVENT_DATA_VERSION);
            } catch (storageError) {
                const message = storageError instanceof Error ? storageError.message : String(storageError);
                setError(`Could not reset browser content: ${message}`);
                throw storageError;
            }
        }

        dataRef.current = restored;
        setData(restored);
        setError(null);
    }, []);

    return (
        <DataContext.Provider
            value={{
                data,
                loading,
                error,
                clearError: () => setError(null),
                migrateLegacy,
                add,
                update,
                remove,
                reset,
            }}
        >
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);

    if (!context) {
        throw new Error("useData must be used inside DataProvider");
    }

    return context;
}
