"use client";

import Image from "next/image";
import React, { useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { FiCopy, FiCheck } from "react-icons/fi";
import { TypeAnimation } from "react-type-animation";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import toast from "react-hot-toast";
import DP from "../public/my-dp.png";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-60, 60], [12, -12]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-60, 60], [-12, 12]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const copyEmail = async () => {
    const email = "ramannagar08082000@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy email.");
    }
  };

  return (
    <section
      ref={ref}
      id="home"
      className="mb-28 max-w-[56rem] text-center sm:mb-0 scroll-mt-[100rem]"
    >
      {/* profile photo with 3D tilt + spinning gradient ring */}
      <div className="flex items-center justify-center mb-6">
        <motion.div
          className="relative cursor-pointer"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            perspective: 800,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "tween", duration: 0.3 }}
        >
          {/* glow behind photo */}
          <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-2xl scale-150 -z-10" />
          {/* spinning gradient ring */}
          <div className="absolute inset-0 rounded-full photo-ring p-[3px] -m-[3px]" />
          {/* gap ring */}
          <div className="absolute inset-0 rounded-full bg-white dark:bg-[#0a0f1e] scale-[1.04]" />
          <Image
            src={DP}
            alt="Raman Nagar — Frontend Engineer"
            width={192}
            height={192}
            quality={95}
            priority={true}
            className="relative h-44 w-44 rounded-full object-cover border-4 border-white dark:border-[#0a0f1e] shadow-2xl"
          />
          {/* availability green dot */}
          <motion.span
            className="absolute bottom-3 right-3 h-4 w-4 rounded-full bg-emerald-400 border-2 border-white dark:border-[#0a0f1e] shadow-md"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            title="Available for opportunities"
          />
        </motion.div>
      </div>

      {/* availability badge + location */}
      <motion.div
        className="flex items-center justify-center gap-3 mb-5 flex-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <span className="badge bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-medium">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for Senior & Full-Stack Frontend Roles
        </span>
        <span className="badge bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300 border border-gray-200 dark:border-white/10">
          <HiLocationMarker className="text-accent" />
          Indore, India
        </span>
      </motion.div>

      {/* heading */}
      <motion.div
        className="mb-7 px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h1 className="font-display text-5xl sm:text-7xl font-black leading-tight mb-3 tracking-tight">
          Hi, I&apos;m <span className="gradient-text">Raman Nagar</span> 👋
        </h1>
        <div className="text-xl sm:text-2xl font-display font-semibold text-gray-700 dark:text-gray-200 h-9">
          <TypeAnimation
            sequence={[
              "Frontend Engineer",
              2200,
              "React & Next.js Architect",
              2200,
              "TypeScript Specialist",
              2200,
              "Visual Workflow & AI Integrator",
              2200,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-accent"
          />
        </div>
        <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-[44rem] mx-auto leading-relaxed">
          Frontend Engineer with{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            4+ years of experience
          </span>{" "}
          building enterprise admin platforms, multilingual SaaS products, and visual workflow builders using React, Next.js, TypeScript, and AI-powered automations.
        </p>
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 text-base font-medium flex-wrap"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Link
          href="#contact"
          className="group bg-[#6366f1] hover:bg-[#4f46e5] text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-105 hover:scale-105 active:scale-95 transition shadow-lg shadow-indigo-500/25 text-sm sm:text-base font-semibold"
          onClick={() => {
            const now = Date.now();
            setActiveSection("Contact");
            setTimeOfLastClick(now);
          }}
        >
          Contact me
          <BsArrowRight className="opacity-80 group-hover:translate-x-1 transition" />
        </Link>

        <a
          className="group bg-white dark:bg-slate-800/90 text-gray-800 dark:text-white px-6 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-105 hover:scale-105 active:scale-95 transition cursor-pointer border border-black/10 dark:border-slate-700 shadow-sm text-sm sm:text-base font-semibold"
          href="/Raman-Resume.pdf"
          download
        >
          Download CV
          <HiDownload className="opacity-60 group-hover:translate-y-0.5 transition" />
        </a>

        {/* Copy email quick button */}
        <button
          onClick={copyEmail}
          className="group bg-white dark:bg-slate-800/90 text-gray-700 dark:text-white px-5 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-105 hover:scale-105 active:scale-95 transition cursor-pointer border border-black/10 dark:border-slate-700 shadow-sm text-sm font-semibold"
          aria-label="Copy email address"
        >
          {copied ? (
            <FiCheck className="text-emerald-500 text-base" />
          ) : (
            <FiCopy className="text-[#6366f1] text-base group-hover:rotate-12 transition-transform" />
          )}
          <span>{copied ? "Copied!" : "Copy Email"}</span>
        </button>

        <div className="flex items-center gap-3">
          <a
            className="bg-white dark:bg-slate-800/90 p-3.5 text-[#6366f1] hover:text-[#4f46e5] flex items-center rounded-full focus:scale-105 hover:scale-105 active:scale-95 transition cursor-pointer border border-black/10 dark:border-slate-700 shadow-sm"
            href="https://www.linkedin.com/in/raman-nagar-733b78158"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <BsLinkedin size={18} />
          </a>

          <a
            className="bg-white dark:bg-slate-800/90 p-3.5 text-[#6366f1] hover:text-[#4f46e5] flex items-center rounded-full focus:scale-105 hover:scale-105 active:scale-95 transition cursor-pointer border border-black/10 dark:border-slate-700 shadow-sm"
            href="https://github.com/Raman-Nagar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithubSquare size={20} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
