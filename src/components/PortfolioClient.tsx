"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { GlassTiltCard } from "@/components/GlassTiltCard";
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from "@/lib/studio-data";

type FilterValue = "All" | ProjectCategory;

export function PortfolioClient() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(activeFilter)
        );

  return (
    <section className="pb-24 pt-10 text-ivory lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* iOS Segmented Pill Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="ios-pill inline-flex flex-wrap items-center gap-1 rounded-full p-1.5"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-obsidian"
                    : "text-stone hover:text-ivory"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-bronze"
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <GlassTiltCard className="ios-glass ios-card-hover rounded-[26px]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block aspect-[16/11] overflow-hidden md:aspect-[4/4]"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent"
                  />

                  <div className="absolute left-5 top-5 z-20">
                    <span className="ios-pill rounded-full px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory">
                      {project.categories.join(" · ")}
                    </span>
                  </div>

                  <div className="absolute inset-x-5 bottom-5 z-20 flex items-end justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl font-normal text-ivory transition-colors group-hover:text-bronze sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs text-stone">
                        {project.studyType} &middot; {project.location}
                      </p>
                    </div>
                    <span className="ios-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ivory transition-all duration-300 group-hover:bg-bronze group-hover:text-obsidian">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </GlassTiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
