import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/asset-path";
import {
  STUDIO_INFO,
  STUDIO_METHOD,
  STUDIO_PRINCIPLES,
} from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "About",
  description: STUDIO_INFO.description,
  path: "/about",
  image: "/images/interior-living.webp",
});

export default function AboutPage() {
  return (
    <StudioPageFrame
      eyebrow="The Idea"
      title={
        <>
          An emerging{" "}
          <span className="italic text-bronze">design identity.</span>
        </>
      }
      description={STUDIO_INFO.description}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="ios-glass relative aspect-[16/10] overflow-hidden rounded-[30px] p-2 sm:rounded-[36px]">
          <Image
            src={assetPath("/images/interior-living.webp")}
            alt="Photorealistic AI concept visualization of a warm living space"
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="rounded-[24px] object-cover sm:rounded-[30px]"
          />
          <div className="absolute inset-2 rounded-[24px] bg-gradient-to-tr from-obsidian/45 via-transparent to-transparent sm:rounded-[30px]" />
        </div>
        <div className="ios-glass-strong rounded-[30px] p-6 sm:p-9">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
            Space · Light · Material
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal sm:text-4xl">
            A portfolio for spatial ideas.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
            SkyOzark is a developing architectural identity and a home for
            concept-led exploration. Its portfolio considers how spatial
            organisation, everyday use, and visual character can inform one
            another. It is not a claim of an established firm, completed
            commissions, or verified professional credentials.
          </p>
          <Link
            href="/services"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
          >
            Explore concept studies
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {STUDIO_PRINCIPLES.map((item, index) => (
          <article
            key={item.title}
            className="ios-glass ios-card-hover rounded-[26px] p-6 sm:p-7"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
              {item.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-2xl font-normal">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-14">
        <div className="mb-6 max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
            Design Considerations
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
            Small decisions,{" "}
            <span className="italic text-bronze">felt every day.</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_METHOD.map((item, index) => (
            <article
              key={item.title}
              className="ios-glass ios-card-hover rounded-[24px] p-5 sm:p-6"
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze">
                {item.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-xl font-normal">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </StudioPageFrame>
  );
}