"use client";

import React, { useState } from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";

const tabs = [
  "All",
  "Featured",
  "Enterprise SaaS",
  "AI & Automation",
  "Open Source",
] as const;
type Tab = (typeof tabs)[number];

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.5);
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filtered = projectsData.filter((p) => {
    if (activeTab === "All") return true;
    if (activeTab === "Featured") return p.featured;
    if (activeTab === "Enterprise SaaS") return p.category === "Enterprise SaaS";
    if (activeTab === "AI & Automation") return p.category === "AI & Automation";
    if (activeTab === "Open Source") return p.category === "Open Source";
    return true;
  });

  return (
    <section ref={ref} id="projects" className="scroll-mt-28 mb-28 w-full max-w-[56rem]">
      <SectionHeading>Featured projects</SectionHeading>

      {/* category filter tabs */}
      <div className="flex justify-center mb-10 overflow-x-auto px-2">
        <div className="relative flex items-center gap-1 p-1 rounded-full glass-card max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 z-10 whitespace-nowrap
                ${
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                }`}
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-full bg-[#6366f1] shadow-lg shadow-indigo-500/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        {filtered.map((project, index) => (
          <Project key={project.title} {...project} index={index} />
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 dark:text-slate-500 py-12">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
