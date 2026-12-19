"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { servicesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "./section-heading";

export default function Services() {
  const { ref } = useSectionInView("Services", 0.2);

  return (
    <section
      ref={ref}
      id="services"
      className="py-20 sm:py-28 scroll-mt-20 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Services"
          title="How I help businesses and startups ship better web products."
          description="Focused, independent development — working directly with you from initial scope through launch without agency overhead."
          align="between"
          action={
            <Link href="#contact" className="btn-secondary group">
              Discuss a Project
              <HiArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.index}
              className="border-r border-b border-line p-7 sm:p-10 bg-paper hover:bg-surface/40 transition-colors"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="font-display text-sm font-medium text-accent">
                {service.index}
              </span>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {service.description}
              </p>

              <ul className="mt-6 space-y-2 border-t border-line pt-5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-accent shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
