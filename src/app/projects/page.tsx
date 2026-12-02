import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { assetPath } from "@/lib/asset-path";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_PROJECTS } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore photorealistic AI concept visualizations for architecture and interiors by SkyOzark.",
  path: "/projects",
  image: "/images/modern-villa.webp",
});

export default function ProjectsPage() {
  return (
    <StudioPageFrame
      eyebrow="Concept Studies"
      title={
        <>
          Made for life,{" "}
          <span className="italic text-bronze">in every detail.</span>
        </>
      }
      description="Photorealistic AI concept visualizations exploring how light, movement, and material can give different spaces their character."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {STUDIO_PROJECTS.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <article>
              <div className="ios-glass relative aspect-[4/3] overflow-hidden rounded-[28px] p-1.5">
                <Image
                  src={assetPath(project.image)}
                  alt={project.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="rounded-[22px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-[22px] bg-gradient-to-t from-obsidian/65 via-transparent to-transparent"
                />
                <span className="ios-pill absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-ivory transition-colors group-hover:bg-bronze group-hover:text-obsidian">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-bronze">
                  {project.category}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal text-ivory transition-colors group-hover:text-bronze">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {project.description}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>
      <p className="ios-glass mt-8 rounded-[20px] px-5 py-4 text-sm leading-relaxed text-stone">
        These are illustrative design explorations, not records of completed
        client commissions. The images are AI-generated visualizations, not
        photographs of completed projects.
      </p>
    </StudioPageFrame>
  );
}