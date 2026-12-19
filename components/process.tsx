"use client";

import React from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";
import SectionHeading from "./section-heading";

export default function Process() {
  return (
    <section className="py-20 sm:py-28 border-b border-line bg-surface/35">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="How I Work"
          title="A clear, collaborative process from idea to handover."
          description="Every engagement follows a structured five-stage rhythm so scope, design direction, and progress stay transparent."
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {processSteps.map((step, index) => (
            <motion.li
              key={step.index}
              className="flex flex-col border-t border-line pt-5"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="font-display text-lg font-medium text-accent">
                {step.index}
              </span>
              <h3 className="mt-3 font-display text-xl font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
