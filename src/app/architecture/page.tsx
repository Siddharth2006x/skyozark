import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SpatialBackdrop } from "@/components/SpatialBackdrop";
import { Reveal } from "@/components/Reveal";
import { assetPath } from "@/lib/asset-path";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Architectural Design",
  description: `Architecture studies for homes, shared spaces, and sites, developed with attention to light, movement, and context by ${STUDIO_INFO.displayName}.`,
  path: "/architecture",
  image: "/images/modern-villa.webp",
  imageAlt: "Photorealistic AI concept visualization of a modern villa",
});

const DISCIPLINES = [
  {
    id: "residential",
    eyebrow: "01 · Homes",
    title: "Rooms around a garden",
    description:
      "A residential concept can consider orientation, shaded edges, privacy, and the connection between shared rooms and outdoor space before a form is developed.",
    image: "/images/modern-villa.webp",
    alt: "Photorealistic AI concept visualization of a contemporary home",
  },
  {
    id: "commercial",
    eyebrow: "02 · Shared Spaces",
    title: "Work, gathering, and pause",
    description:
      "Shared spaces call for legible routes and places to focus. A study can consider how arrival, daylight, gathering, and quieter work might share one plan.",
    image: "/images/studio-hero.webp",
    alt: "Photorealistic AI concept visualization of a modern workplace building",
  },
  {
    id: "urban-planning",
    eyebrow: "03 · Landscape & Site Studies",
    title: "Homes in their landscape",
    description:
      "A residential concept can explore connections to its setting through framed views, terraces, planted edges, and a gradual transition from sheltered rooms to open air.",
    image: "/images/landscape-residence.webp",
    alt: "Photorealistic AI concept visualization of a landscaped residence at sunset",
  },
];

export default function ArchitecturePage() {
  return (
    <>
      <SpatialBackdrop src="/images/modern-villa.webp" />
      <PageHeader
        eyebrow="Architecture Design"
        title="Architecture shaped by place"
        italicWord="place"
        description="We study orientation, movement, and the edges between inside and out to find an architectural direction suited to its setting."
        breadcrumbLabel="Architecture"
      />

      <section className="py-16 text-ivory lg:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-6 lg:px-10">
          {DISCIPLINES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <div
                id={item.id}
                className="ios-glass ios-card-hover grid items-center gap-8 overflow-hidden rounded-[32px] p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
              >
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                    <Image
                      src={assetPath(item.image)}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
                    {item.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-stone">
                    {item.description}
                  </p>
                  <div className="mt-7">
                    <Link
                      href="/projects"
                      className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
                    >
                      <span>Explore Concept Studies</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div
              id="climate-and-comfort"
              className="ios-glass-strong flex flex-col justify-between gap-6 rounded-[32px] p-8 lg:flex-row lg:items-center lg:p-12"
            >
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
                  04 &mdash; Climate & Comfort
                </p>
                <h2 className="mt-2 font-serif text-3xl text-ivory sm:text-4xl">
                  Start with the{" "}
                  <span className="italic text-bronze">conditions.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
                  Our studies ask how orientation, shade, ventilation, and
                  water use could influence the design. The right response
                  depends on the site and brief; these are questions to
                  investigate, not performance guarantees.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
              >
                <span>View Concept Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
