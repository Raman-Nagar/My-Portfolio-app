"use client";

import { useRef } from "react";
import { projectsData } from "@/lib/data";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { HiExternalLink } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";

type ProjectProps = (typeof projectsData)[number] & { index: number };

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  liveUrl,
  gitUrl,
  featured,
  company,
  category,
  index,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.25 1"],
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ scale: scaleProgress, opacity: opacityProgress }}
      className="group w-full max-w-[50rem] mx-auto"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: "easeOut" }}
    >
      <section className="glass-card w-full rounded-2xl overflow-hidden relative sm:min-h-[23rem] hover:shadow-[0_0_40px_rgba(99,102,241,0.22)] transition-all duration-300 dark:text-white border border-white/60 dark:border-slate-800/80">
        {/* Mobile image preview */}
        <div className="block sm:hidden w-full h-48 relative overflow-hidden bg-slate-900">
          <Image
            src={imageUrl}
            alt={`Screenshot of ${title}`}
            fill
            sizes="(max-width: 640px) 100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>

        {/* Content container */}
        <div className="pt-5 pb-6 px-5 sm:pl-9 sm:pr-4 sm:pt-8 sm:max-w-[54%] flex flex-col justify-between sm:group-even:ml-[20rem] min-h-[19rem]">
          <div>
            {/* Badges row */}
            <div className="flex items-center gap-2 mb-2.5 flex-wrap">
              {featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-[#6366f1] text-white shadow-sm">
                  ⭐ Featured
                </span>
              )}
              {category && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-[#6366f1] dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/40">
                  {category}
                </span>
              )}
              {company && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.65rem] font-medium tracking-wide bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-white/70">
                  {company}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-white tracking-tight">
              {title}
            </h3>

            {/* Complete, untruncated description */}
            <p className="mt-2.5 leading-relaxed text-gray-600 dark:text-slate-300 text-xs sm:text-sm">
              {description}
            </p>
          </div>

          <div>
            {/* Tags list */}
            <ul className="flex flex-wrap mt-4 gap-1.5">
              {tags.map((tag, tagIndex) => (
                <li
                  className="bg-[#6366f1]/10 text-[#6366f1] dark:bg-[#6366f1]/20 dark:text-indigo-300 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider rounded-full border border-[#6366f1]/20"
                  key={tagIndex}
                >
                  {tag}
                </li>
              ))}
            </ul>

            {/* Action buttons */}
            <div className="mt-5 flex items-center gap-3 flex-wrap">
              {liveUrl && (
                <Link
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6366f1] text-white text-xs font-semibold hover:bg-[#4f46e5] active:scale-95 transition shadow-sm shadow-indigo-500/30"
                >
                  <HiExternalLink className="text-sm" />
                  Live Preview
                </Link>
              )}
              {gitUrl && (
                <Link
                  href={gitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-gray-800 dark:text-white text-xs font-semibold border border-black/10 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/80 active:scale-95 transition"
                >
                  <FaGithub className="text-sm" />
                  Source Code
                </Link>
              )}
              {!liveUrl && !gitUrl && (
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 font-medium italic">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Production / Internal Architecture
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Desktop floating screenshot */}
        <div className="hidden sm:block">
          {liveUrl ? (
            <Link href={liveUrl} target="_blank" tabIndex={-1} aria-label={`View ${title}`}>
              <Image
                src={imageUrl}
                alt={`Screenshot of ${title}`}
                quality={95}
                className="absolute top-8 -right-36 w-[27rem] rounded-t-xl shadow-2xl
                  transition duration-300
                  group-hover:scale-[1.03]
                  group-hover:-translate-x-3
                  group-hover:translate-y-2
                  group-hover:-rotate-1
                  group-even:group-hover:translate-x-3
                  group-even:group-hover:translate-y-2
                  group-even:group-hover:rotate-1
                  group-even:right-[initial] group-even:-left-36 border border-black/10 dark:border-white/10"
              />
            </Link>
          ) : (
            <Image
              src={imageUrl}
              alt={`Screenshot of ${title}`}
              quality={95}
              className="absolute top-8 -right-36 w-[27rem] rounded-t-xl shadow-2xl
                transition duration-300
                group-hover:scale-[1.03]
                group-hover:-translate-x-3
                group-hover:translate-y-2
                group-hover:-rotate-1
                group-even:group-hover:translate-x-3
                group-even:group-hover:translate-y-2
                group-even:group-hover:rotate-1
                group-even:right-[initial] group-even:-left-36 border border-black/10 dark:border-white/10"
            />
          )}
        </div>
      </section>
    </motion.div>
  );
}
