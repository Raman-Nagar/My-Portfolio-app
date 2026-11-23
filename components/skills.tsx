"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiReactquery,
  SiTailwindcss,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPrisma,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiJest,
  SiPostman,
  SiFigma,
  SiN8N,
} from "react-icons/si";
import {
  TbBrandReactNative,
  TbComponents,
  TbNetwork,
  TbSchema,
  TbLanguage,
  TbApi,
  TbWebhook,
  TbCpu,
} from "react-icons/tb";
import { FaAws } from "react-icons/fa";
import { VscSparkle } from "react-icons/vsc";
import { RiRobot2Line } from "react-icons/ri";

const skillGroups = [
  {
    label: "Frontend Core & Architecture",
    color: "bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/50",
    labelColor: "text-indigo-600 dark:text-indigo-400",
    skills: [
      { name: "React.js", icon: SiReact, color: "text-cyan-500" },
      { name: "Next.js (App Router)", icon: SiNextdotjs, color: "text-gray-900 dark:text-white" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-yellow-500" },
      { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
      { name: "CSS3", icon: SiCss, color: "text-blue-500" },
    ],
  },
  {
    label: "State, Forms & Workflow Systems",
    color: "bg-violet-50/60 dark:bg-violet-950/30 border-violet-100 dark:border-violet-900/50",
    labelColor: "text-violet-600 dark:text-violet-400",
    skills: [
      { name: "TanStack Query", icon: SiReactquery, color: "text-red-500" },
      { name: "React Flow", icon: TbNetwork, color: "text-purple-500" },
      { name: "React Query Builder", icon: TbSchema, color: "text-indigo-500" },
      { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-600" },
      { name: "RTK Query", icon: SiRedux, color: "text-violet-500" },
      { name: "React Hook Form", icon: TbBrandReactNative, color: "text-pink-500" },
      { name: "Zod Validation", icon: TbBrandReactNative, color: "text-blue-500" },
      { name: "next-intl (i18n)", icon: TbLanguage, color: "text-emerald-500" },
    ],
  },
  {
    label: "UI Systems & Styling",
    color: "bg-sky-50/60 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900/50",
    labelColor: "text-sky-600 dark:text-sky-400",
    skills: [
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
      { name: "Material UI", icon: SiMui, color: "text-blue-500" },
      { name: "ShadCN UI", icon: TbComponents, color: "text-gray-900 dark:text-white" },
      { name: "Figma to Code", icon: SiFigma, color: "text-pink-500" },
    ],
  },
  {
    label: "Backend, Database & APIs",
    color: "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/50",
    labelColor: "text-emerald-600 dark:text-emerald-400",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "text-green-600" },
      { name: "Express.js", icon: SiExpress, color: "text-gray-700 dark:text-gray-300" },
      { name: "MongoDB & Mongoose", icon: SiMongodb, color: "text-green-500" },
      { name: "Prisma ORM", icon: SiPrisma, color: "text-slate-800 dark:text-slate-200" },
      { name: "RESTful APIs", icon: TbApi, color: "text-sky-500" },
      { name: "RBAC Authentication", icon: TbCpu, color: "text-indigo-500" },
    ],
  },
  {
    label: "Testing, Cloud & CI/CD",
    color: "bg-orange-50/60 dark:bg-orange-950/30 border-orange-100 dark:border-orange-900/50",
    labelColor: "text-orange-600 dark:text-orange-400",
    skills: [
      { name: "Docker", icon: SiDocker, color: "text-blue-500" },
      { name: "AWS (EC2, ECR, S3)", icon: FaAws, color: "text-orange-500" },
      { name: "Jest Testing", icon: SiJest, color: "text-red-600" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "text-blue-500" },
      { name: "Git & GitLab CI", icon: SiGit, color: "text-red-500" },
      { name: "Postman", icon: SiPostman, color: "text-orange-600" },
    ],
  },
  {
    label: "AI-Assisted Dev & Automation",
    color: "bg-fuchsia-50/60 dark:bg-fuchsia-950/30 border-fuchsia-100 dark:border-fuchsia-900/50",
    labelColor: "text-fuchsia-600 dark:text-fuchsia-400",
    skills: [
      { name: "n8n Workflow Automation", icon: SiN8N, color: "text-rose-500" },
      { name: "Event Webhooks", icon: TbWebhook, color: "text-purple-500" },
      { name: "Cursor & Claude AI", icon: VscSparkle, color: "text-amber-500" },
      { name: "OpenAI Codex", icon: RiRobot2Line, color: "text-emerald-500" },
    ],
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.03 * i, duration: 0.35 },
  }),
};

export default function Skills() {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[56rem] w-full scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>Technical skills</SectionHeading>

      <div className="flex flex-col gap-4 sm:gap-5">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.label}
            className={`glass-card rounded-2xl p-4 sm:p-5 ${group.color}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.07, duration: 0.4 }}
          >
            <div className="flex items-center justify-between mb-3.5">
              <span
                className={`text-xs font-bold uppercase tracking-widest ${group.labelColor}`}
              >
                {group.label}
              </span>
              <span className="text-[0.65rem] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                {group.skills.length} Technologies
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <motion.li
                  key={skill.name}
                  className="flex items-center gap-2 bg-white/85 dark:bg-slate-800/80 border border-white/80 dark:border-slate-700/60 backdrop-blur-sm rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium text-gray-800 dark:text-white/90 shadow-sm hover:shadow-md hover:shadow-indigo-500/10 hover:-translate-y-0.5 hover:border-[#6366f1]/40 transition-all duration-200"
                  variants={fadeIn}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  custom={gi * 6 + si}
                >
                  <skill.icon className={`text-base shrink-0 ${skill.color}`} />
                  <span>{skill.name}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
