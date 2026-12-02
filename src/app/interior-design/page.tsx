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
  title: "Interior Design",
  description: `Interior design studies shaped around daily routines, daylight, storage, and material choices by ${STUDIO_INFO.displayName}.`,
  path: "/interior-design",
  image: "/images/interior-living.webp",
  imageAlt: "AI-generated concept visualisation of a residential interior",
});

const INTERIOR_PILLARS = [
  {
    eyebrow: "01 · Spatial Composition",
    title: "Daylight and Spatial Rhythm",
    description:
      "We shape a room around the way it is used: where people settle, what they reach for, how daylight changes, and which details deserve emphasis.",
    image: "/images/interior-living.webp",
    alt: "Photorealistic AI concept visualization of a warm living room",
  },
  {
    eyebrow: "02 · Material Exploration",
    title: "Storage and Material Studies",
    description:
      "Storage, preparation, and shared meals each need a place. This study explores how a clear work surface and tactile finishes can support those routines.",
    image: "/images/interior-kitchen.webp",
    alt: "Photorealistic AI concept visualization of a contemporary kitchen",
  },
];

export default function InteriorDesignPage() {
  return (
    <>
      <SpatialBackdrop src="/images/interior-living.webp" />
      <PageHeader
        eyebrow="Interior Design"
        title="Interiors for the everyday"
        italicWord="everyday"
        description="We bring layout, light, storage, and material choices together around the routines that make a place feel like yours."
        breadcrumbLabel="Interiors"
      />

      <section className="py-16 text-ivory lg:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-6 lg:px-10">
          {INTERIOR_PILLARS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <div className="ios-glass ios-card-hover grid items-center gap-8 overflow-hidden rounded-[32px] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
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
                      className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
                    >
                      <span>View Concept Studies</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
