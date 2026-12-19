"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { HiArrowRight, HiArrowDown } from "react-icons/hi";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { SITE } from "@/lib/data";
import DP from "@/public/my-dp.png";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.4);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  const navigateTo = (section: "Contact" | "Work") => {
    setActiveSection(section);
    setTimeOfLastClick(Date.now());
  };

  return (
    <section
      ref={ref}
      id="home"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial copy */}
          <motion.div
            className="lg:col-span-7 xl:col-span-8"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="editorial-label flex items-center gap-2.5 mb-6">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-6 bg-accent"
              />
              {SITE.name} — Independent Developer &amp; Frontend Engineer
            </p>

            <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[4rem] xl:text-[4.35rem] font-medium leading-[1.04] tracking-tightest text-ink">
              Building Digital Experiences That Move Businesses Forward.
            </h1>

            <p className="mt-7 max-w-xl text-base sm:text-lg text-ink-muted leading-relaxed">
              {SITE.supportingStatement}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="#contact"
                onClick={() => navigateTo("Contact")}
                className="btn-primary group"
              >
                Start a Project
                <HiArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="#work"
                onClick={() => navigateTo("Work")}
                className="btn-secondary group"
              >
                Explore My Work
                <HiArrowDown
                  size={15}
                  className="opacity-70 transition-transform group-hover:translate-y-0.5"
                />
              </Link>

              <Link
                href="/resume"
                className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors underline underline-offset-4 decoration-line hover:decoration-accent"
              >
                Resume
              </Link>
            </div>

            <p className="mt-8 text-xs text-ink-muted tracking-wide">
              React · Next.js · TypeScript · Enterprise SaaS · Business Websites
              <span className="mx-2 text-line">|</span>
              {SITE.location}
            </p>
          </motion.div>

          {/* Authentic portrait */}
          <motion.div
            className="lg:col-span-5 xl:col-span-4 flex lg:justify-end"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <figure className="w-full max-w-[19rem] sm:max-w-[21rem] lg:max-w-full">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-[#f4f3ef] dark:bg-[#1f1e1b]">
                <Image
                  src={DP}
                  alt="Portrait of Raman Nagar, Frontend Engineer and Independent Web Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 336px, 380px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-ink-muted">
                <span>Raman Nagar</span>
                <span className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                  />
                  Open to select projects &amp; roles
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
