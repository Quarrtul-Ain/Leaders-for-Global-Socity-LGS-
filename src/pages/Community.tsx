import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Btn } from "@/components/ui";
import { avatarColor, initialsOf } from "@/data";
import { useData } from "@/store/DataContext";
import { cn } from "@/utils/cn";
import heroImg from "@/assets/hero-join.jpg";
import teamImg from "@/assets/team-photo.jpg";

const tabs = ["All", "LGS Team", "Our Speakers"] as const;

const categoryForTab = (tab: (typeof tabs)[number]): string =>
  tab === "LGS Team" ? "Ambassadors" : tab;

const lgsTeamAliases = new Set([
  "akash ali",
  "aakash ali",
  "aakash (manthar) ali",
  "rashid khan",
  "rashid ali junejo",
  "sumaya",
  "sumiya waheed",
  "nouman",
  "muhammad nouman",
  "dr. anna",
  "dr. anna w karunatilleke",
  "tauha malak",
  "tuaha malik",
]);

export default function Community() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [query, setQuery] = useState("");
  const [openMember, setOpenMember] = useState<string | null>(null);
  const { data } = useData();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.members
      .filter((member) => {
        if (member.group === "Fellows") return false;
        const matchesQuery =
          !q ||
          member.name.toLowerCase().includes(q) ||
          member.country.toLowerCase().includes(q) ||
          member.role.toLowerCase().includes(q) ||
          (member.hoverDetails?.toLowerCase().includes(q) ?? false);
        const matchesGroup = tab === "All" || member.group === categoryForTab(tab);
        if (!matchesQuery || !matchesGroup) return false;

        const normalizedName = member.name.trim().toLowerCase();
        return !(
          tab === "All" &&
          member.group !== "Ambassadors" &&
          lgsTeamAliases.has(normalizedName)
        );
      })
      .sort((a, b) => {
        const ambassadorOrder = [
          "mem-amb-1",
          "mem-amb-2",
          "mem-amb-3",
          "mem-amb-4",
          "mem-amb-5",
          "mem-amb-6",
          "mem-amb-7",
        ];
        const aIndex = ambassadorOrder.indexOf(a.id);
        const bIndex = ambassadorOrder.indexOf(b.id);
        if (aIndex !== -1 || bIndex !== -1) {
          if (aIndex === -1) return 1;
          if (bIndex === -1) return -1;
          return aIndex - bIndex;
        }
        return 0;
      });
  }, [data.members, tab, query]);

  return (
    <>
      <PageHero
        image={heroImg}
        crumb="Community"
        title="Our Community"
        subtitle="Meet the people behind the movement."
        compact
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-center gap-2 border-b border-navy-100 pb-4">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={cn(
                  "rounded-full px-4 py-2 font-display text-[13px] font-semibold transition-all duration-300",
                  tab === item
                    ? "bg-brand-red text-white shadow-md shadow-brand-red/25"
                    : "bg-navy-50 text-navy-800 hover:bg-navy-100"
                )}
                aria-pressed={tab === item}
              >
                {item}
              </button>
            ))}
            <label className="relative ml-auto block w-full sm:w-64">
              <span className="sr-only">Search members</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                aria-label="Search members by name, country, or role"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search members..."
                className="w-full rounded-full border border-navy-100 bg-navy-50/40 py-2.5 pl-10 pr-4 text-sm focus:border-navy-400 focus:bg-white focus:outline-none"
              />
            </label>
          </Reveal>

          <p className="mt-4 text-xs text-slate-500" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? "member" : "members"}
            {tab !== "All" ? ` in ${tab}` : ""}
          </p>

          <div className="relative mt-9 overflow-hidden rounded-[2rem] bg-white px-4 py-10 shadow-[0_8px_30px_rgba(34,34,34,0.06)] sm:px-6 lg:px-10 lg:py-12">
            <div className="relative grid grid-cols-2 items-start gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-5 lg:gap-x-4 xl:grid-cols-6 xl:gap-x-5">
              {filtered.map((member, index) => {
                const isOpen = openMember === member.id;
                return (
                  <Reveal
                    key={member.id}
                    delay={(index % 6) * 90}
                    variant="zoom"
                    as="article"
                    className="flex min-w-0 flex-col items-center text-center"
                  >
                    <article
                      tabIndex={0}
                      className="group flex w-full flex-col items-center outline-none"
                      onMouseEnter={() => setOpenMember(member.id)}
                      onMouseLeave={() => setOpenMember(null)}
                      onFocus={() => setOpenMember(member.id)}
                      onBlur={() => setOpenMember(null)}
                      onClick={() => setOpenMember((open) => open === member.id ? null : member.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setOpenMember((open) => open === member.id ? null : member.id);
                        }
                        if (event.key === "Escape") setOpenMember(null);
                      }}
                      aria-expanded={isOpen}
                    >
                      <div
                        className={cn(
                          "flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-[#E6E6E6] bg-white font-display text-xl font-bold text-[#222222] shadow-[0_10px_24px_rgba(34,34,34,0.12)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03] sm:h-36 sm:w-36 lg:h-40 lg:w-40",
                          avatarColor(member.name)
                        )}
                      >
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={`${member.name} profile`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          initialsOf(member.name)
                        )}
                      </div>
                      <h2 className="mt-4 max-w-full break-words font-display text-sm font-bold leading-snug text-[#222222] sm:text-base lg:text-lg">
                        {member.name}
                      </h2>
                      <p className="mt-1.5 flex items-center justify-center gap-1 text-xs text-[#666666] sm:text-sm">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="break-words">{member.country}</span>
                      </p>
                      {member.hoverDetails && (
                        <div
                          className={cn(
                            "mt-3 w-full overflow-hidden rounded-xl border border-[#E6E6E6] bg-white px-2.5 py-0 text-left shadow-[0_8px_20px_rgba(34,34,34,0.08)] transition-all duration-300",
                            "max-h-0 translate-y-2 opacity-0",
                            "group-hover:max-h-40 group-hover:translate-y-0 group-hover:py-3 group-hover:opacity-100",
                            isOpen && "max-h-40 translate-y-0 py-3 opacity-100"
                          )}
                          aria-hidden={!isOpen}
                        >
                          <p className="text-[9px] leading-snug text-[#666666] sm:text-[10px]">
                            {member.hoverDetails}
                          </p>
                        </div>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-navy-200 bg-navy-50/40 p-12 text-center">
              <p className="font-display text-lg font-bold text-navy-900">No members found</p>
              <p className="mt-1.5 text-sm text-slate-500">Try another group or keyword.</p>
            </div>
          )}
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="zoom">
            <div className="relative overflow-hidden rounded-2xl bg-navy-950 shadow-xl">
              <img
                src={teamImg}
                alt="LGS members together"
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-900/40" />
              <div className="relative flex flex-col items-center justify-between gap-6 px-6 py-12 text-center sm:px-12 md:flex-row md:text-left">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    Together, We Create a Difference
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-navy-100/85">
                    Join LGS today and become part of a community across 15+ countries.
                  </p>
                </div>
                <Btn to="/join" arrow className="shrink-0">
                  Join the Community
                </Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
