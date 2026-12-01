import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SpatialBackdrop } from "@/components/SpatialBackdrop";
import { Reveal } from "@/components/Reveal";
import { GlassTiltCard } from "@/components/GlassTiltCard";
import { createPageMetadata } from "@/lib/seo";
import { JOURNAL_POSTS, STUDIO_INFO } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Journal",
  description: `Insights, architectural essays, and modern home inspiration from ${STUDIO_INFO.displayName}.`,
  path: "/journal",
  image: "/images/hero-horizon.jpg",
  imageAlt: "SkyOzark architectural journal",
});

export default function JournalPage() {
  const featured = JOURNAL_POSTS.find((p) => p.featured) ?? JOURNAL_POSTS[0];
  const others = JOURNAL_POSTS.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <SpatialBackdrop src="/images/interior-kitchen.jpg" />
      <PageHeader
        eyebrow="Journal"
        title="Insights, Ideas & Inspiration"
        italicWord="Inspiration"
        description="Editorial perspectives on climate-responsive architecture, tactile materiality, and contemporary living."
        breadcrumbLabel="Journal"
      />

      <section className="pb-24 pt-10 text-ivory lg:pb-32">
        <div className="mx-auto max-w-6xl space-y-8 px-6 lg:px-10">
          {/* Featured Article */}
          <Reveal>
            <GlassTiltCard className="ios-glass ios-card-hover rounded-[32px] p-5 sm:p-7">
              <Link href={`/journal/${featured.slug}`} className="group block">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[22px]">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1152px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                  />
                  <div className="ios-pill absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-ivory">
                    <span className="text-bronze">{featured.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <Clock className="h-3 w-3 text-bronze" aria-hidden="true" />
                    <span>{featured.readTime}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-serif text-3xl font-normal text-ivory transition-colors group-hover:text-bronze sm:text-4xl">
                      {featured.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
                      {featured.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-bronze">
                    <span>Read Article</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </GlassTiltCard>
          </Reveal>

          {/* Secondary Article Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((post, idx) => (
              <Reveal key={post.slug} delay={0.07 * (idx + 1)}>
                <GlassTiltCard className="ios-glass ios-card-hover h-full rounded-[28px] p-5">
                  <Link
                    href={`/journal/${post.slug}`}
                    className="group flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
                        <Image
                          src={post.image}
                          alt={post.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 540px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                        <span>{post.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="text-stone">{post.readTime}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-normal text-ivory transition-colors group-hover:text-bronze sm:text-3xl">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t hairline-border pt-4">
                      <span className="text-xs font-medium text-ivory">
                        Read Essay
                      </span>
                      <span className="ios-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-ivory transition-colors group-hover:bg-bronze group-hover:text-obsidian">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </GlassTiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
