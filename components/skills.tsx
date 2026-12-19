"use client";

import React from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import SectionHeading from "./section-heading";

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & technologies."
          description="Grouped by how I actually use them in production — frontend architecture, state and forms, backend APIs, infrastructure, and workflow automation."
        />

        <div className="border-t border-line divide-y divide-line">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.label}
              className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.35,
                delay: index * 0.03,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h3 className="md:col-span-3 editorial-label text-ink">
                {group.label}
              </h3>
              <ul className="md:col-span-9 flex flex-wrap gap-x-6 gap-y-2 text-sm sm:text-base text-ink-muted">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-ink">
                    {skill}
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
