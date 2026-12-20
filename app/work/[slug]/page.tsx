import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import { allCaseStudies, getCaseStudyBySlug, SITE } from "@/lib/data";
import ProjectCover from "@/components/project-cover";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allCaseStudies.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.status}`,
    description: project.summary,
    alternates: {
      canonical: `${SITE.url}/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Raman Nagar`,
      description: project.summary,
      url: `${SITE.url}/work/${project.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = allCaseStudies.findIndex((p) => p.slug === slug);
  const nextProject =
    allCaseStudies[(currentIndex + 1) % allCaseStudies.length];

  return (
    <main id="main-content" className="pt-28 pb-24 sm:pt-36">
      <article className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors mb-10"
        >
          <HiArrowLeft size={15} />
          Back to Selected Work
        </Link>

        {/* Header */}
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
              {project.status}
            </span>
            <span className="text-xs text-ink-muted">{project.category}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.06] tracking-tightest text-ink">
            {project.title}
          </h1>

          <p className="mt-5 text-lg text-ink-muted leading-relaxed">
            {project.summary}
          </p>

          {/* Status transparency note */}
          {project.statusNote && (
            <p className="mt-5 rounded-lg border border-line bg-surface px-4 py-3 text-xs sm:text-sm text-ink-muted">
              <strong className="font-medium text-ink">Status note:</strong>{" "}
              {project.statusNote}
            </p>
          )}

          {/* Action links */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {project.status.includes("Preview")
                  ? "Open Live Preview"
                  : "Visit Live Project"}
                <HiArrowUpRight size={15} />
              </a>
            )}
            {project.gitUrl && (
              <a
                href={project.gitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={14} />
                View Repository
              </a>
            )}
            {project.secondaryGitUrl && (
              <a
                href={project.secondaryGitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={14} />
                {project.secondaryGitLabel || "Secondary Repository"}
              </a>
            )}
          </div>
        </header>

        {/* Metadata bar */}
        <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-line py-6">
          <div>
            <dt className="editorial-label mb-1">Role</dt>
            <dd className="text-sm font-medium text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="editorial-label mb-1">
              {project.organization ? "Organization" : "Category"}
            </dt>
            <dd className="text-sm font-medium text-ink">
              {project.organization || project.category}
            </dd>
          </div>
          <div>
            <dt className="editorial-label mb-1">
              {project.timeline ? "Timeline" : "Status"}
            </dt>
            <dd className="text-sm font-medium text-ink">
              {project.timeline || project.status}
            </dd>
          </div>
          <div>
            <dt className="editorial-label mb-1">Stack</dt>
            <dd className="text-sm text-ink-muted">
              {project.tags.slice(0, 4).join(", ")}
            </dd>
          </div>
        </dl>

        {/* Visual cover / authentic screenshot */}
        <div className="mt-12">
          <ProjectCover
            project={project}
            priority
            aspectClass="aspect-[16/9]"
            showFooterCta={false}
          />
          {project.image && (
            <p className="mt-3 text-xs text-ink-muted">
              Authentic application screenshot from the project.
            </p>
          )}
          {!project.image && (
            <p className="mt-3 text-xs text-ink-muted">
              Typographic editorial cover used because no approved public
              screenshot is attached for this project.
            </p>
          )}
        </div>

        {/* Structured Case Study Content */}
        <div className="mt-16 space-y-14 max-w-3xl">
          <section>
            <h2 className="font-display text-2xl font-medium text-ink mb-4">
              1. Project Overview
            </h2>
            <p className="text-base text-ink-muted leading-[1.75]">
              {project.overview}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-ink mb-4">
              2. Problem &amp; Objective
            </h2>
            <p className="text-base text-ink-muted leading-[1.75]">
              {project.objective}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-ink mb-4">
              3. Approach
            </h2>
            <p className="text-base text-ink-muted leading-[1.75]">
              {project.approach}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-ink mb-4">
              4. My Contribution
            </h2>
            <ul className="space-y-2.5">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-ink-muted leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-ink mb-4">
              5. Technical Implementation
            </h2>
            <p className="text-base text-ink-muted leading-[1.75]">
              {project.implementation}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-ink mb-4">
              6. Key Features
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-lg border border-line bg-surface-elevated px-4 py-3 text-sm text-ink"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {project.architecture && project.architecture.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-medium text-ink mb-4">
                7. Architecture Overview
              </h2>
              <p className="text-sm text-ink-muted mb-5">
                Sanitized high-level view of the frontend and integration layers
                without exposing proprietary source code or internal endpoints.
              </p>
              <ol className="divide-y divide-line border border-line rounded-xl overflow-hidden bg-surface-elevated">
                {project.architecture.map((node, index) => (
                  <li
                    key={node.label}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
                  >
                    <span className="font-display text-sm text-accent shrink-0 sm:w-8">
                      0{index + 1}
                    </span>
                    <div className="sm:w-52 shrink-0">
                      <p className="text-sm font-medium text-ink">
                        {node.label}
                      </p>
                    </div>
                    <p className="text-sm text-ink-muted">{node.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.verificationNote && (
            <section className="rounded-xl border border-line bg-surface p-6">
              <p className="editorial-label mb-2">Accuracy &amp; Verification</p>
              <p className="text-sm text-ink-muted leading-relaxed">
                {project.verificationNote}
              </p>
            </section>
          )}
        </div>

        {/* Next steps & next case study */}
        <footer className="mt-20 pt-10 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <p className="editorial-label mb-2">Next Case Study</p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group inline-flex items-center gap-2 font-display text-2xl font-medium text-ink hover:text-accent transition-colors"
            >
              {nextProject.title}
              <HiArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <Link href="/#contact" className="btn-primary shrink-0">
            Start a Similar Project
            <HiArrowRight size={16} />
          </Link>
        </footer>
      </article>
    </main>
  );
}
