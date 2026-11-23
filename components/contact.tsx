"use client";

import React, { useRef } from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

export default function Contact() {
  const { ref } = useSectionInView("Contact");
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="mb-20 sm:mb-28 w-[min(100%,38rem)] text-center"
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      viewport={{
        once: true,
      }}
    >
      <SectionHeading>Get in touch</SectionHeading>

      <p className="text-gray-600 dark:text-slate-300 -mt-6 text-sm sm:text-base leading-relaxed px-4">
        I&apos;m currently open to Senior Frontend, React/Next.js, and Full-Stack opportunities. Contact me directly at{" "}
        <a
          className="underline font-semibold text-[#6366f1] dark:text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300"
          href="mailto:ramannagar08082000@gmail.com"
        >
          ramannagar08082000@gmail.com
        </a>{" "}
        or call{" "}
        <a
          className="underline font-semibold text-[#6366f1] dark:text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300"
          href="tel:+918770283974"
        >
          +91 8770283974
        </a>
        .
      </p>

      <form
        ref={formRef}
        className="mt-8 flex flex-col gap-3.5 px-4"
        action={async (formData) => {
          const { error } = await sendEmail(formData);

          if (error) {
            toast.error(error, { duration: 6000 });
            return;
          }

          toast.success(
            "Thanks for reaching out! I'll get back to you promptly."
          );
          formRef.current?.reset();
        }}
      >
        <input
          className="h-14 px-4 rounded-xl bg-white/70 dark:bg-slate-800/60 border border-black/10 dark:border-slate-700/60 backdrop-blur-md text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/50 focus:border-[#6366f1]/50 transition-all shadow-sm text-sm"
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder="Your email address"
        />
        <textarea
          className="rounded-xl bg-white/70 dark:bg-slate-800/60 border border-black/10 dark:border-slate-700/60 backdrop-blur-md p-4 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/50 focus:border-[#6366f1]/50 transition-all shadow-sm resize-none text-sm"
          name="message"
          placeholder="Your message (project details, job opportunity, or inquiry)..."
          required
          rows={4}
          maxLength={5000}
        />
        <SubmitBtn />
      </form>
    </motion.section>
  );
}
