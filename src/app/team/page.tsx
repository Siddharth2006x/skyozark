import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_COLLABORATION_ROLES } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Team",
  description:
    "Learn how design, project coordination, and specialist collaborators can contribute to a SkyOzark project.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <StudioPageFrame
      eyebrow="Working Together"
      title={
        <>
          A clear brief,{" "}
          <span className="italic text-bronze">shared with care.</span>
        </>
      }
      description="The people involved depend on each project's needs. These descriptions explain the functions that may contribute, rather than naming a fixed staff roster."
    >
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {STUDIO_COLLABORATION_ROLES.map((role, index) => (
          <article
            key={role.number}
            className="ios-glass ios-card-hover rounded-[28px] p-6 sm:p-8"
            style={{ animationDelay: `${index * 55}ms` }}
          >
            <div className="flex items-start gap-4">
              <span className="font-serif text-3xl text-bronze">
                {role.number}
              </span>
              <div>
                <h2 className="font-serif text-2xl font-normal">
                  {role.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {role.description}
                </p>
              </div>
            </div>
            <ul className="mt-6 grid gap-2.5">
              {role.responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  {responsibility}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Approach
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {role.approach}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Focus
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {role.focus}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="ios-glass-strong mt-8 flex flex-col gap-5 rounded-[26px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
            Project contributors
          </p>
          <p className="mt-2 font-serif text-2xl">
            The right mix depends on the work.
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
            Names and responsibilities are confirmed with each project brief.
            Individual profiles will be added only when they are ready to be
            shared.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 self-start rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory sm:self-auto"
        >
          Start a conversation
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </StudioPageFrame>
  );
}
