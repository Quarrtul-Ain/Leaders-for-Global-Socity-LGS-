import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Btn } from "@/components/ui";
import { avatarColor, initialsOf, type Member } from "@/data";
import { useData } from "@/store/DataContext";
import { cn } from "@/utils/cn";
import fellowshipImage from "@/assets/fellowship.jpg";

const completedCohort = "Future Skills Fellowship - July 2026";
const nextCohort = "FSF Cohort 2";
const cohortFor = (member: Member) =>
  member.cohort?.trim() || (member.id.startsWith("mem-fellow-") ? completedCohort : "");

export default function Fellowship() {
  const { data } = useData();
  const [selectedCohort, setSelectedCohort] = useState(completedCohort);
  const fellows = data.members.filter((member) => member.group === "Fellows");
  const cohortNames = new Set(fellows.map(cohortFor).filter(Boolean));
  const cohorts = [
    completedCohort,
    nextCohort,
    ...Array.from(cohortNames)
      .filter((cohort) => cohort !== completedCohort && cohort !== nextCohort)
      .sort((a, b) => a.localeCompare(b)),
  ];
  const activeCohort = cohorts.includes(selectedCohort)
    ? selectedCohort
    : cohorts[0] ?? completedCohort;

  const cohortMembers = fellows
    .filter((member) => cohortFor(member) === activeCohort)
    .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

  return (
    <>
      <PageHero
        image={fellowshipImage}
        crumb="Fellowship"
        title="Future Skills Fellowship"
        subtitle="Building practical skills, confidence, and a community of young leaders."
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
              <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                About the Fellowship
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-950">
                Skills for a future of impact
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                The Future Skills Fellowship (FSF) helps young people grow practical
                skills, leadership capacity, and a global mindset through learning,
                mentorship, and community.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                The July 2026 cohort has completed its fellowship. We are preparing
                to announce the next cohort soon.
              </p>
            </Reveal>

            <Reveal
              delay={100}
              className="flex flex-col justify-center rounded-2xl bg-navy-950 p-6 text-white shadow-lg sm:p-8"
            >
              <span className="inline-flex w-fit items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                Next cohort · Announcement coming soon
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold">
                Stay connected
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-100/80">
                Follow LGS updates for the next Future Skills Fellowship application
                announcement.
              </p>
              <Btn to="/contact" size="sm" className="mt-5 w-fit" arrow>
                Contact LGS
              </Btn>
            </Reveal>
          </div>

          <div className="mt-14">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  Our Fellows
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">
                  Cohort profiles
                </h2>
              </div>
            </Reveal>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose a fellowship cohort">
              {cohorts.map((cohort) => {
                const count = fellows.filter((member) => cohortFor(member) === cohort).length;
                const selected = cohort === activeCohort;
                return (
                  <button
                    key={cohort}
                    type="button"
                    onClick={() => setSelectedCohort(cohort)}
                    aria-pressed={selected}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all",
                      selected
                        ? "border-navy-900 bg-navy-900 text-white shadow-md shadow-navy-900/15"
                        : "border-navy-100 bg-white text-navy-800 hover:border-brand-red/40 hover:bg-red-50/50"
                    )}
                  >
                    {cohort}
                    <span className={cn(
                      "rounded-full px-2 py-0.5 text-xs",
                      selected ? "bg-white/15 text-white" : "bg-navy-50 text-slate-500"
                    )}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy-50/70 px-4 py-3 ring-1 ring-navy-100">
              <p className="font-display text-sm font-bold text-navy-900">{activeCohort}</p>
              <p className="text-sm text-slate-500">
                {cohortMembers.length} {cohortMembers.length === 1 ? "fellow" : "fellows"}
              </p>
            </div>

            {cohortMembers.length ? (
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {cohortMembers.map((fellow, index) => (
                  <Reveal
                    key={fellow.id}
                    delay={(index % 5) * 70}
                    className="group rounded-2xl border border-navy-100 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:p-5"
                  >
                    <div
                      className={cn(
                        "mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-navy-50 font-display text-xl font-bold text-navy-800 sm:h-32 sm:w-32",
                        avatarColor(fellow.name)
                      )}
                    >
                      {fellow.image ? (
                        <img
                          src={fellow.image}
                          alt={`${fellow.name} profile`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        initialsOf(fellow.name)
                      )}
                    </div>
                    <h3 className="mt-4 break-words font-display text-sm font-bold text-navy-950 sm:text-base">
                      {fellow.name}
                    </h3>
                    <p className="mt-1 flex items-center justify-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fellow.country}</span>
                    </p>
                    {fellow.hoverDetails && (
                      <p className="mt-3 line-clamp-4 text-left text-xs leading-relaxed text-slate-600">
                        {fellow.hoverDetails}
                      </p>
                    )}
                    {fellow.linkedinUrl && (
                      <a
                        href={fellow.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-red hover:underline"
                      >
                        LinkedIn <ArrowRight className="h-3 w-3" />
                      </a>
                    )}
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed border-navy-200 bg-navy-50/40 p-10 text-center">
                <p className="font-display text-lg font-bold text-navy-900">
                  Fellow profiles are being added
                </p>
                <p className="mt-1.5 text-sm text-slate-500">
                {activeCohort === nextCohort
                  ? "The next cohort will be announced soon. Fellow profiles will appear here once they are added."
                  : "Please check back soon for this cohort’s profiles."}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
