import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Btn } from "@/components/ui";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { useData } from "@/store/DataContext";
import heroImg from "@/assets/hero-events.jpg";

export default function Blog() {
  const { eventId } = useParams<{ eventId: string }>();
  const { data } = useData();
  const event = data.events.find(
    (item) => item.id === eventId && item.status === "Past"
  );
  const relatedEvents = data.events
    .filter((item) => item.status === "Past" && item.id !== event?.id)
    .slice(0, 3);

  if (!event) {
    return (
      <>
        <PageHero
          image={heroImg}
          crumb="Blog"
          title="Recap not found"
          subtitle="This event recap is no longer available."
          compact
        />
        <section className="px-4 py-12 text-center">
          <Btn to="/programs#events" variant="outline">
            Back to Past Events
          </Btn>
        </section>
      </>
    );
  }

  return (
    <>
      <header className="relative isolate overflow-hidden bg-navy-950">
        <img
          src={event.image ?? heroImg}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/45" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-red via-brand-red/60 to-transparent" />

        <div className="mx-auto flex min-h-[440px] w-full max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <Link
              to="/programs#events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Past Events
            </Link>
          </Reveal>

          <Reveal delay={100} className="mt-10 max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
              LGS Event Journal
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {event.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/85 sm:text-lg">
              A look back at the people, ideas, and moments from this gathering.
            </p>
          </Reveal>

          <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-navy-950/45 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm">
              <CalendarDays className="h-4 w-4 text-brand-red" aria-hidden="true" />
              {event.day ? `${event.month} ${event.day}, ${event.year}` : `${event.month} ${event.year}`}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-navy-950/45 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm">
              <MapPin className="h-4 w-4 text-brand-red" aria-hidden="true" />
              {event.meta}
            </span>
          </Reveal>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-navy-50/70 to-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
            <Reveal
              as="article"
              className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-9"
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                The recap
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">
                A gathering to remember
              </h2>
              <div className="mt-6 h-px bg-gradient-to-r from-brand-red/70 via-navy-100 to-transparent" />
              <p className="mt-6 whitespace-pre-line text-base leading-8 text-slate-700 sm:text-lg">
                {event.blurb}
              </p>
            </Reveal>

            <Reveal
              delay={100}
              className="h-fit rounded-2xl bg-navy-950 p-6 text-white shadow-lg shadow-navy-950/10"
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                Event snapshot
              </p>
              <h2 className="mt-2 font-display text-xl font-bold">At a glance</h2>
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-navy-100/60">Date</p>
                    <p className="mt-1 text-sm font-semibold">
                      {event.day ? `${event.month} ${event.day}, ${event.year}` : `${event.month} ${event.year}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-navy-100/60">Event details</p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed">{event.meta}</p>
                  </div>
                </div>
              </div>
              <Link
                to="/programs#events"
                className="mt-6 inline-flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              >
                Explore past events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>

        {relatedEvents.length > 0 && (
          <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
            <div className="mx-auto w-full max-w-6xl">
              <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                    Keep exploring
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">
                    More from the event journal
                  </h2>
                </div>
                <Link
                  to="/programs#events"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 transition-colors hover:text-brand-red"
                >
                  All past events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>

              <div className="grid gap-5 md:grid-cols-3">
                {relatedEvents.map((relatedEvent, index) => (
                  <Reveal
                    key={relatedEvent.id}
                    delay={index * 80}
                    as="article"
                    className="group overflow-hidden rounded-xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lg"
                  >
                    <Link to={`/blog/${relatedEvent.id}`} className="block h-full">
                      <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                        <img
                          src={relatedEvent.image ?? heroImg}
                          alt=""
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                        <span className="absolute bottom-3 left-4 font-display text-xs font-bold uppercase tracking-wide text-white">
                          {relatedEvent.month} {relatedEvent.year}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg font-bold leading-snug text-navy-950 transition-colors group-hover:text-brand-red">
                          {relatedEvent.title}
                        </h3>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-700">
                          Read recap
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
