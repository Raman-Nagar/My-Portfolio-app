import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HiDownload, HiArrowLeft } from "react-icons/hi";
import { experiencesData, skillGroups, SITE } from "@/lib/data";
import PrintButton from "@/components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Curriculum vitae for Raman Nagar — Frontend Engineer & Independent Web Developer specializing in React, Next.js, TypeScript, and SaaS applications.",
  alternates: {
    canonical: `${SITE.url}/resume`,
  },
};

export default function ResumePage() {
  return (
    <main id="main-content" className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
          >
            <HiArrowLeft size={15} />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <PrintButton />
            <a href={SITE.resumePdf} download className="btn-primary">
              <HiDownload size={16} />
              Download PDF
            </a>
          </div>
        </div>

        <article className="rounded-2xl border border-line bg-surface-elevated p-8 sm:p-12 print:border-0 print:p-0">
          <header className="border-b border-line pb-8">
            <h1 className="font-display text-4xl font-medium tracking-tightest text-ink">
              {SITE.name}
            </h1>
            <p className="mt-2 text-base font-medium text-accent">
              Frontend Engineer &amp; Independent Web Developer
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-ink underline underline-offset-4 decoration-line"
              >
                {SITE.email}
              </a>{" "}
              ·{" "}
              <a href={SITE.phoneHref} className="hover:text-ink">
                {SITE.phone}
              </a>{" "}
              · {SITE.location}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink underline underline-offset-4 decoration-line"
              >
                LinkedIn
              </a>{" "}
              ·{" "}
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink underline underline-offset-4 decoration-line"
              >
                GitHub
              </a>
            </p>
          </header>

          <section className="py-8 border-b border-line">
            <h2 className="editorial-label text-ink mb-3">Summary</h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Frontend Engineer with {SITE.experienceYearsLabel} of professional
              experience building web applications, enterprise admin dashboards,
              and multilingual SaaS interfaces using React, Next.js, and
              TypeScript. Experienced with TanStack Query, Redux Toolkit, RTK
              Query, React Flow, React Query Builder, React Hook Form, Zod,
              next-intl, Node.js, Express, MongoDB, Prisma, Docker, and AWS EC2,
              S3, and ECR deployment workflows.
            </p>
          </section>

          <section className="py-8 border-b border-line">
            <h2 className="editorial-label text-ink mb-6">
              Professional Experience
            </h2>
            <div className="space-y-8">
              {experiencesData.map((role) => (
                <div key={`${role.company}-${role.date}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-display text-xl font-medium text-ink">
                      {role.title} — {role.company}
                    </h3>
                    <span className="text-xs font-medium text-ink-muted shrink-0">
                      {role.date}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {role.location}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                    {role.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="py-8 border-b border-line">
            <h2 className="editorial-label text-ink mb-5">Technical Skills</h2>
            <div className="space-y-3">
              {skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <span className="sm:col-span-3 font-medium text-ink">
                    {group.label}
                  </span>
                  <span className="sm:col-span-9 text-ink-muted">
                    {group.skills.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-8">
            <h2 className="editorial-label text-ink mb-3">Education</h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h3 className="font-medium text-ink text-sm sm:text-base">
                Swami Vivekanand College of Engineering, Indore
              </h3>
              <span className="text-xs text-ink-muted">2017 – 2021</span>
            </div>
            <p className="text-sm text-ink-muted mt-1">
              Bachelor of Technology (7.2 / 10 CGPA)
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
