import React from "react";
import Image from "next/image";
import clsx from "clsx";
import type { ProjectItem } from "@/lib/types";

const styleMap: Record<
  ProjectItem["coverStyle"],
  { bg: string; fg: string; muted: string; border: string; grid: string }
> = {
  charcoal: {
    bg: "bg-[#181715]",
    fg: "text-[#F4F2ED]",
    muted: "text-[#A8A29E]",
    border: "border-[#2C2A27]",
    grid: "rgba(244,242,237,0.06)",
  },
  warm: {
    bg: "bg-[#EFE7DC] dark:bg-[#231D17]",
    fg: "text-[#1E1914] dark:text-[#F4EFE9]",
    muted: "text-[#6E5F4E] dark:text-[#B5A593]",
    border: "border-[#DFD4C4] dark:border-[#3A3026]",
    grid: "rgba(110,95,78,0.08)",
  },
  sand: {
    bg: "bg-[#F3EEE6] dark:bg-[#211E19]",
    fg: "text-[#1F1C18] dark:text-[#F4F1EC]",
    muted: "text-[#6D6558] dark:text-[#ACA395]",
    border: "border-[#E3DACB] dark:border-[#37322A]",
    grid: "rgba(109,101,88,0.08)",
  },
  stone: {
    bg: "bg-[#ECEBE6] dark:bg-[#1E1E1C]",
    fg: "text-[#161614] dark:text-[#F4F3EF]",
    muted: "text-[#5C5B55] dark:text-[#A2A097]",
    border: "border-[#DCDAD2] dark:border-[#30302C]",
    grid: "rgba(92,91,85,0.08)",
  },
  slate: {
    bg: "bg-[#E8ECEF] dark:bg-[#181C20]",
    fg: "text-[#141A1F] dark:text-[#F0F4F7]",
    muted: "text-[#52606C] dark:text-[#98A6B2]",
    border: "border-[#D5DCE2] dark:border-[#293036]",
    grid: "rgba(82,96,108,0.08)",
  },
  sage: {
    bg: "bg-[#E9EFEA] dark:bg-[#19201B]",
    fg: "text-[#161F18] dark:text-[#EFF5F0]",
    muted: "text-[#536457] dark:text-[#99AA9D]",
    border: "border-[#D6DFD8] dark:border-[#2B352E]",
    grid: "rgba(83,100,87,0.08)",
  },
};

interface ProjectCoverProps {
  project: ProjectItem;
  priority?: boolean;
  aspectClass?: string;
  showFooterCta?: boolean;
}

/**
 * Displays authentic application screenshots when available and approved.
 * For concepts without verified local screenshots or confidential employer projects,
 * displays an honest typographic editorial cover instead of fake UI mockups.
 */
export default function ProjectCover({
  project,
  priority = false,
  aspectClass = "aspect-[1800/971]",
  showFooterCta = true,
}: ProjectCoverProps) {
  if (project.image) {
    return (
      <div
        className={clsx(
          "relative w-full overflow-hidden rounded-xl border border-line bg-surface",
          aspectClass
        )}
      >
        <Image
          src={project.image}
          alt={project.imageAlt || `Screenshot of ${project.title}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          className={clsx(
            project.imageFit === "contain"
              ? "object-contain object-center"
              : "object-cover object-top",
            "transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          )}
        />
      </div>
    );
  }

  const theme = styleMap[project.coverStyle];

  return (
    <div
      className={clsx(
        "relative w-full overflow-hidden rounded-xl border flex flex-col justify-between p-6 sm:p-8 transition-transform duration-500 ease-out",
        aspectClass,
        theme.bg,
        theme.border
      )}
      style={{
        backgroundImage: `linear-gradient(to right, ${theme.grid} 1px, transparent 1px), linear-gradient(to bottom, ${theme.grid} 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <span
          className={clsx(
            "text-[0.65rem] font-semibold uppercase tracking-[0.2em]",
            theme.muted
          )}
        >
          {project.coverLabel}
        </span>
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-accent shrink-0"
        />
      </div>

      <div className="my-auto py-4">
        <p
          className={clsx(
            "font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium leading-[1.08] tracking-tightest transition-transform duration-500 ease-out group-hover:translate-x-1",
            theme.fg
          )}
        >
          {project.title}
        </p>
        <p className={clsx("mt-2.5 text-xs sm:text-sm max-w-sm", theme.muted)}>
          {project.subtitle}
        </p>
      </div>

      <div
        className={clsx(
          "flex items-center justify-between gap-4 pt-3 border-t",
          theme.border
        )}
      >
        <span className={clsx("text-[0.7rem] tracking-wide", theme.muted)}>
          {project.coverMeta}
        </span>
        {showFooterCta && (
          <span className={clsx("text-[0.7rem] font-medium", theme.fg)}>
            Case Study →
          </span>
        )}
      </div>
    </div>
  );
}
