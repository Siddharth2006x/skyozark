import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Compass,
  Hammer,
  Ruler,
  Sofa,
} from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/asset-path";
import { ALL_SERVICES } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Design Interests",
  description:
    "Explore SkyOzark's architectural and interior design interests through concept studies; these are not confirmed commercial services.",
  path: "/services",
});

const SERVICE_ICONS = {
  compass: Compass,
  sofa: Sofa,
  building: Building2,
  hammer: Hammer,
  ruler: Ruler,
} as const;

export default function ServicesPage() {
  return (
    <StudioPageFrame
      eyebrow="Areas of Exploration"
      title={
        <>
          Questions of space,{" "}
          <span className="italic text-bronze">use, and form.</span>
        </>
      }
      description="These areas describe SkyOzark's design interests and portfolio demonstrations, not a confirmed list of commercially available services."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ALL_SERVICES.map((service, index) => {
          const Icon = SERVICE_ICONS[service.icon];

          return (
            <Link
              key={service.id}
              href={service.href}
              className="group"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <article className="ios-glass ios-card-hover relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] p-5 sm:min-h-[420px]">
                <Image
                  src={assetPath(service.image)}
                  alt={`Photorealistic AI concept visualization for ${service.title}`}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/10"
                />
                <div className="relative z-10">
                  <span className="ios-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-bronze">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-normal text-ivory">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-ivory">
                    Explore area
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
      <p className="ios-glass mt-8 rounded-[20px] px-5 py-4 text-sm leading-relaxed text-stone">
        Any future project would require its availability, scope, and roles to
        be agreed in advance. Technical design, approvals, and regulated work
        must be undertaken by appropriately qualified professionals.
      </p>
    </StudioPageFrame>
  );
}