"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "./section-heading";

export default function Experience() {
  const { ref } = useSectionInView("Experience", 0.2);

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 sm:py-28 scroll-mt-20 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Experience"
          title="Professional employment history."
          description="Full-time engineering roles building production web applications, enterprise admin portals, and full-stack platforms — distinct from my independent freelance work."
          align="between"
          action={
            <Link href="/resume" className="btn-secondary">
              View Full Resume
            </Link>
          }
        />

        <div className="divide-y divide-line border-y border-line">
          {experiencesData.map((role, index) => (
            <motion.article
              key={`${role.company}-${role.date}`}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Left metadata */}
              <div className="lg:col-span-4">
                <p className="text-sm font-medium text-ink">{role.date}</p>
                <p className="mt-1 text-sm text-accent font-medium">
                  {role.company}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">{role.location}</p>
                {role.current && (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                    />
                    Current role
                  </span>
                )}
              </div>

              {/* Right details */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-2xl font-medium text-ink tracking-tight">
                  {role.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {role.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {role.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-ink leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
                  <p className="text-xs text-ink-muted">
                    {role.stack.join(" · ")}
                  </p>

                  {role.caseStudySlugs && role.caseStudySlugs.length > 0 && (
                    <div className="flex flex-wrap items-center gap-4">
                      {role.caseStudySlugs.map((cs) => (
                        <Link
                          key={cs.slug}
                          href={`/work/${cs.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent transition-colors"
                        >
                          {cs.label}
                          <HiArrowUpRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
