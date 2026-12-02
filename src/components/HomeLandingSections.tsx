import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Hammer,
  Ruler,
  Sofa,
} from "lucide-react";

import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { GlassTiltCard } from "@/components/GlassTiltCard";
import { Reveal } from "@/components/Reveal";
import { assetPath } from "@/lib/asset-path";
import {
  ALL_SERVICES,
  STUDIO_COLLABORATION_PILLARS,
  STUDIO_INFO,
  STUDIO_PRINCIPLES,
  STUDIO_PROCESS,
} from "@/lib/studio-data";

const SERVICE_ICONS = {
  compass: Compass,
  sofa: Sofa,
  building: Building2,
  hammer: Hammer,
  ruler: Ruler,
} as const;

export function HomeLandingSections() {
  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden border-t hairline-border bg-charcoal/45 px-5 py-20 text-ivory sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="ios-glass relative aspect-[16/11] overflow-hidden rounded-[30px] p-2 sm:rounded-[36px]">
                <Image
                  src={assetPath("/images/interior-living.webp")}
                  alt="Photorealistic AI concept visualization of a calm living space"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rounded-[24px] object-cover sm:rounded-[30px]"
                />
                <div className="absolute inset-2 rounded-[24px] bg-gradient-to-tr from-obsidian/45 via-transparent to-transparent sm:rounded-[30px]" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                The Practice
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl">
                Design that starts{" "}
                <span className="italic text-bronze">with listening.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-stone sm:text-base">
                {STUDIO_INFO.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
                Each study begins with questions: where might afternoon sun
                fall, what needs to be close at hand, and how could one room
                lead into another? The answers suggest a direction rather than
                a fixed formula.
              </p>
              <Link
                href="/about"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
              >
                About SkyOzark
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {STUDIO_PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.045}>
                <article className="ios-glass ios-card-hover h-full rounded-[24px] p-5 sm:p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-bronze">
                    {principle.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-normal">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="our-expertise"
        className="relative overflow-hidden bg-obsidian px-5 py-20 text-ivory sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Areas of Exploration
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Spatial ideas,{" "}
                <span className="italic text-bronze">considered carefully.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
                These portfolio demonstrations explore architectural and
                interior questions; they are not a confirmed list of available
                professional services.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon];

              return (
                <Reveal key={service.id} delay={index * 0.035}>
                  <Link href={service.href} className="group block h-full">
                    <GlassTiltCard className="ios-glass relative flex min-h-[310px] h-full flex-col justify-end overflow-hidden rounded-[26px] p-5">
                      <Image
                        src={assetPath(service.image)}
                        alt={`${service.title} AI concept visualization`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/10"
                      />
                      <div className="relative z-10">
                        <span className="ios-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-bronze">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="mt-4 font-serif text-xl font-normal">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-stone">
                          {service.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory">
                          View exploration
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </GlassTiltCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="ios-glass-strong mt-8 flex flex-col gap-5 rounded-[26px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
                A clear starting point
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
                A future design conversation could begin with the place, your
                priorities, and the questions a concept might address. Any
                service scope would need to be agreed separately.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
            >
              View services
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <FeaturedProjectsSection />

      <section
        id="portfolio-context"
        className="border-y hairline-border bg-charcoal/40 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="ios-glass-strong rounded-[30px] p-7 sm:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Portfolio Context
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
                Concepts,{" "}
                <span className="italic text-bronze">not commissions.</span>
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone sm:text-base">
                The portfolio contains three design explorations presented
                through AI-generated visualisations. They do not depict
                verified completed projects or commissioned works.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="team-overview"
        className="bg-charcoal/35 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                  How We Collaborate
                </p>
                <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                  A considered approach,{" "}
                  <span className="italic text-bronze">built on dialogue.</span>
                </h2>
              </div>
              <Link
                href="/team"
                className="ios-pill inline-flex items-center gap-2 self-start rounded-full px-5 py-3 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze sm:self-auto"
              >
                Collaboration principles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {STUDIO_COLLABORATION_PILLARS.slice(0, 3).map((role, index) => (
              <Reveal key={role.number} delay={index * 0.045}>
                <article className="ios-glass ios-card-hover h-full rounded-[22px] p-5">
                  <p className="font-serif text-2xl text-bronze">
                    {role.number}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-normal">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {role.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-relaxed text-stone/80">
            These are proposed design principles, not staff profiles or claims
            of a permanent in-house team.
          </p>
        </div>
      </section>

      <section
        id="design-process"
        className="bg-charcoal/40 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Proposed Process
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                From first questions{" "}
                <span className="italic text-bronze">to clear next steps.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                This proposed workflow can be adapted to a future project
                scope. It describes an approach to design exploration, not a
                record of completed commissions.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PROCESS.slice(0, 4).map((stage, index) => (
              <Reveal key={stage.number} delay={index * 0.04}>
                <article className="ios-glass ios-card-hover h-full rounded-[22px] p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-bronze">
                    Step {stage.number}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-normal">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {stage.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/process"
              className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
            >
              See all stages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
            >
              Contact SkyOzark
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="collaborate"
        className="relative overflow-hidden bg-obsidian px-5 py-20 text-ivory sm:px-8 lg:py-28"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bronze/10 blur-[140px]" />
        <div className="ios-glass-strong relative mx-auto max-w-5xl rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
            A Design Conversation
          </p>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-6xl">
            Tell us about{" "}
            <span className="italic text-bronze">your place.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
            Share an architectural idea, the place it concerns, and the
            questions you would like a concept study to explore.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
            >
              Contact SkyOzark
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/projects"
              className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
            >
              Browse concept studies
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-7 text-[10px] leading-relaxed tracking-wide text-stone">
            Place · Use · Material · Light
          </p>
        </div>
      </section>
    </>
  );
}
