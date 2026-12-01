import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { SpatialBackdrop } from "@/components/SpatialBackdrop";
import { createPageMetadata } from "@/lib/seo";
import { JOURNAL_POSTS } from "@/lib/studio-data";

interface JournalDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: JournalDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "The requested journal article could not be found.",
      path: `/journal/${slug}`,
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
  });
}

export default async function JournalArticlePage({
  params,
}: JournalDetailProps) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <SpatialBackdrop src={post.image} alt={post.imageAlt} />
      <article className="pb-24 pt-32 text-ivory sm:pt-40">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Link
          href="/journal"
          className="ios-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-stone transition-colors hover:text-ivory"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Journal</span>
        </Link>

        <div className="mt-8 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-bronze">
          <span>{post.category}</span>
          <span aria-hidden="true">&middot;</span>
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{post.readTime}</span>
        </div>
        <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] sm:text-6xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-stone">
          {post.excerpt}
        </p>

        <div className="ios-glass mt-10 overflow-hidden rounded-[32px] p-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[24px]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-stone sm:text-lg">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="ios-glass-strong mt-14 flex flex-col justify-between gap-6 rounded-[28px] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
              Start a Conversation
            </p>
            <h2 className="mt-1 font-serif text-2xl text-ivory">
              Planning a residential or commercial space?
            </h2>
          </div>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-bronze px-6 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </article>
    </>
  );
}
