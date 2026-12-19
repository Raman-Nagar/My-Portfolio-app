"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { useSectionInView } from "@/lib/hooks";
import { SITE } from "@/lib/data";

export default function About() {
  const { ref } = useSectionInView("About", 0.25);

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 sm:py-28 scroll-mt-20 border-b border-line bg-surface/35"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="editorial-label mb-3 flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.1] tracking-tightest text-ink">
              Engineering reliability, shaped by product clarity.
            </h2>
          </div>

          <motion.div
            className="lg:col-span-8 space-y-5 text-base sm:text-[1.06rem] text-ink-muted leading-[1.75]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-ink">
              I&apos;m Raman Nagar, a Frontend Engineer and independent web
              developer based in Indore, India, working with businesses,
              startups, and engineering teams.
            </p>

            <p>
              Over the past four years, I have focused on turning complex
              business requirements into clean, maintainable web interfaces —
              from multilingual invoicing SaaS workflows and enterprise RBAC
              admin portals to visual workflow builders and full-stack web
              applications.
            </p>

            <p>
              My foundation spans both modern frontend engineering (React,
              Next.js, TypeScript, state and form architecture) and practical
              backend delivery (Node.js, Express, MongoDB, Prisma, REST APIs),
              alongside hands-on experience with Docker and AWS deployment
              workflows. That breadth helps me make sound architectural
              decisions and collaborate smoothly across design and engineering.
            </p>

            <p>
              Independently, I partner directly with founders and businesses who
              want a thoughtful website or custom web application without agency
              layers — combining clear communication, disciplined design
              execution, and reliable code that is easy to maintain long after
              launch.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-sm">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent transition-colors"
              >
                Start a conversation
                <HiArrowRight size={15} />
              </Link>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-ink transition-colors underline underline-offset-4 decoration-line hover:decoration-accent"
              >
                Connect on LinkedIn
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-ink transition-colors underline underline-offset-4 decoration-line hover:decoration-accent"
              >
                Browse GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
