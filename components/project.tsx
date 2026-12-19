"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import type { ProjectItem } from "@/lib/types";
import ProjectCover from "./project-cover";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      className="group flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.45,
        delay: (index % 2) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/work/${project.slug}`}
        aria-label={`Read case study for ${project.title}`}
        className="block focus-visible:rounded-xl"
      >
        <ProjectCover project={project} />
      </Link>

      <div className="mt-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-accent">{project.status}</span>
          <span className="text-ink-muted">{project.role}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-ink">
          <Link
            href={`/work/${project.slug}`}
            className="hover:text-accent transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-muted">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-line flex flex-wrap items-center gap-5 text-sm">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent transition-colors"
          >
            Case Study
            <HiArrowUpRight size={15} />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
            >
              {project.status.includes("Preview") ? "Live Preview" : "Live Site"}
              <HiArrowUpRight size={14} />
            </a>
          )}

          {project.gitUrl && (
            <a
              href={project.gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink transition-colors"
            >
              <FaGithub size={13} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
