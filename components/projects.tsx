"use client";

import React, { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { HiArrowUpRight } from "react-icons/hi2";
import { enterpriseCaseStudies, projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "./section-heading";
import ProjectCard from "./project";
import ProjectCover from "./project-cover";

const filters = [
  "All",
  "SaaS & Web Applications",
  "Business Websites & Digital Experiences",
  "Automation",
] as const;

type Filter = (typeof filters)[number];

const workflowProjects = [
  {
    title: "Lead Generation Automation Agent",
    summary:
      "Built an n8n workflow that extracts business leads from Google Maps, records them as structured entries in Google Sheets, and triggers automated email outreach.",
    tools: "n8n · Google Maps · Google Sheets · Email",
  },
  {
    title: "Webhook Form Automation Pipeline",
    summary:
      "Implemented an event-driven n8n workflow that receives form submissions through webhooks, validates each payload, sends notifications, and routes API requests.",
    tools: "n8n · Webhooks · REST APIs",
  },
];

export default function Projects() {
  const { ref } = useSectionInView("Work", 0.15);
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const saasProjects = projectsData.filter(
    (p) => p.category === "SaaS & Web Applications"
  );
  const webProjects = projectsData.filter(
    (p) => p.category === "Business Websites & Digital Experiences"
  );

  const showSaas =
    activeFilter === "All" || activeFilter === "SaaS & Web Applications";
  const showWeb =
    activeFilter === "All" ||
    activeFilter === "Business Websites & Digital Experiences";

  return (
    <section
      ref={ref}
      id="work"
      className="py-20 sm:py-28 scroll-mt-20 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Products, websites & automation."
          description="A selection of independent products, web applications, business website previews, and n8n workflows."
          align="between"
          action={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1.5 md:max-w-sm"
            >
              {filters.map((filter) => {
                const isSelected = activeFilter === filter;
                const shortLabel =
                  filter === "Business Websites & Digital Experiences"
                    ? "Business Websites"
                    : filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={clsx(
                      "rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors border",
                      isSelected
                        ? "bg-ink text-paper border-ink"
                        : "bg-transparent text-ink-muted border-line hover:border-ink/40 hover:text-ink"
                    )}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Category 1: SaaS & Web Applications */}
        {showSaas && (
          <div className="mb-16 last:mb-0">
            <div className="mb-8 flex items-baseline justify-between border-b border-line pb-3">
              <h3 className="font-display text-xl sm:text-2xl font-medium text-ink">
                SaaS &amp; Web Applications
              </h3>
              <span className="text-xs text-ink-muted">
                {saasProjects.length} projects
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {saasProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {/* Category 2: Business Websites & Digital Experiences */}
        {showWeb && (
          <div className={showSaas ? "pt-12 border-t border-line" : ""}>
            <div className="mb-8 flex items-baseline justify-between border-b border-line pb-3">
              <h3 className="font-display text-xl sm:text-2xl font-medium text-ink">
                Business Websites &amp; Digital Experiences
              </h3>
              <span className="text-xs text-ink-muted">
                {webProjects.length} projects
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {webProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {(activeFilter === "All" || activeFilter === "Automation") && (
          <section className={showWeb ? "mt-16" : ""}>
            <h3 className="mb-6 border-b border-line pb-3 font-display text-xl sm:text-2xl font-medium text-ink">
              Automation &amp; AI Workflow Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
              {workflowProjects.map((project) => (
                <article key={project.title}>
                  <h4 className="font-display text-xl font-medium text-ink">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {project.summary}
                  </p>
                  <p className="mt-3 text-xs text-ink-muted">{project.tools}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Dedicated Professional Experience Case Studies band */}
        <div className="mt-24 pt-16 border-t border-line">
          <div className="max-w-2xl mb-10">
            <p className="editorial-label mb-3 flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              Professional Employment
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tightest text-ink">
              Experience-Based Enterprise Case Studies
            </h3>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Team-developed commercial systems I contributed to during my
              full-time roles. Presented without proprietary source code,
              confidential dashboards, or private client data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {enterpriseCaseStudies.map((study) => (
              <article
                key={study.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-elevated transition-colors hover:border-ink/30"
              >
                <div>
                  <Link
                    href={`/work/${study.slug}`}
                    aria-label={`Read case study for ${study.title}`}
                    className="block border-b border-line"
                  >
                    <ProjectCover
                      project={study}
                      aspectClass="aspect-[16/9]"
                    />
                  </Link>
                  <div className="p-6 pb-4">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent">
                      {study.organization}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-medium text-ink leading-snug">
                      <Link
                        href={`/work/${study.slug}`}
                        className="hover:text-accent transition-colors"
                      >
                        {study.title}
                      </Link>
                    </h4>
                    <p className="mt-1 text-xs text-ink-muted">
                      {study.timeline}
                    </p>
                    <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-6 mb-6 pt-4 border-t border-line flex items-center justify-between">
                  <span className="text-xs text-ink-muted">
                    Experience-Based Case Study
                  </span>
                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    Read
                    <HiArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
