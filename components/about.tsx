"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { HiOutlineCode, HiOutlineSparkles, HiOutlineServer, HiOutlineGlobe } from "react-icons/hi";

const bentoStats = [
  {
    icon: HiOutlineCode,
    value: "4+ Years",
    label: "Production Experience",
    detail: "Building scalable enterprise dashboards & SaaS platforms",
    gradient: "from-indigo-500/10 to-indigo-500/0",
    border: "border-indigo-500/20",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  {
    icon: HiOutlineGlobe,
    value: "Multilingual SaaS",
    label: "wemindGo & eFaktura",
    detail: "Serbian e-invoicing sync with next-intl (SR, RU, EN locales)",
    gradient: "from-violet-500/10 to-violet-500/0",
    border: "border-violet-500/20",
    text: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: HiOutlineServer,
    value: "Visual Builders",
    label: "React Flow & Query Builder",
    detail: "Enterprise rule engines with schema validation (Zod, RHF)",
    gradient: "from-sky-500/10 to-sky-500/0",
    border: "border-sky-500/20",
    text: "text-sky-600 dark:text-sky-400",
  },
  {
    icon: HiOutlineSparkles,
    value: "AI & Automations",
    label: "n8n & Webhooks",
    detail: "Lead-generation agents & event-driven data pipelines",
    gradient: "from-pink-500/10 to-pink-500/0",
    border: "border-pink-500/20",
    text: "text-pink-600 dark:text-pink-400",
  },
];

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[50rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>

      {/* Bento Grid Highlights */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        {bentoStats.map((item, index) => (
          <div
            key={index}
            className={`glass-card rounded-2xl p-5 border ${item.border} relative overflow-hidden group hover:shadow-lg hover:shadow-indigo-500/10 transition-all`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-50 pointer-events-none`} />
            <div className="relative z-10 flex items-start gap-4">
              <div className={`p-2.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm ${item.text}`}>
                <item.icon size={24} />
              </div>
              <div>
                <span className={`text-xl font-display font-bold ${item.text} block`}>
                  {item.value}
                </span>
                <span className="text-xs font-semibold text-gray-800 dark:text-slate-200 uppercase tracking-wide block mt-0.5">
                  {item.label}
                </span>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Narrative Bio */}
      <div className="text-sm sm:text-base text-gray-700 dark:text-slate-300 space-y-4 leading-relaxed text-left max-w-[46rem] mx-auto glass-card p-6 sm:p-8 rounded-2xl border border-white/60 dark:border-slate-800">
        <p>
          I&apos;m a <strong className="text-gray-900 dark:text-white font-semibold">Frontend Engineer with 4+ years of professional experience</strong> architecting production web apps, enterprise admin dashboards, and multilingual SaaS products. I specialize in bridging complex business requirements into intuitive, performant user experiences.
        </p>

        <p>
          My core expertise centers around{" "}
          <span className="font-semibold text-[#6366f1] dark:text-indigo-400">
            React.js, Next.js (App Router), TypeScript, and Redux Toolkit
          </span>
          , with deep mastery in{" "}
          <span className="font-semibold text-[#6366f1] dark:text-indigo-400">
            TanStack Query, React Flow, React Query Builder, React Hook Form, and Zod
          </span>
          . I also build robust full-stack features using <strong className="text-gray-900 dark:text-white">Node.js, Express, Prisma, and MongoDB</strong>, containerizing services with <strong className="text-gray-900 dark:text-white">Docker</strong> and deploying them on <strong className="text-gray-900 dark:text-white">AWS (EC2, ECR, S3)</strong>.
        </p>

        <p>
          I actively integrate <strong className="text-gray-900 dark:text-white">AI-assisted development tools (Cursor, Claude, OpenAI Codex)</strong> and <strong className="text-gray-900 dark:text-white">n8n workflow automations</strong> to accelerate feature delivery, build resilient data pipelines, and streamline developer velocity.
        </p>

        <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 pt-2 border-t border-black/5 dark:border-slate-700/60">
          Beyond programming, I enjoy competitive chess, cricket, and diving into tech innovations.
        </p>
      </div>
    </motion.section>
  );
}
