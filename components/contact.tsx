"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { HiMail, HiCheckCircle } from "react-icons/hi";
import { FiCopy, FiCheck } from "react-icons/fi";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import { SITE } from "@/lib/data";
import SubmitBtn from "./submit-btn";

const projectTypes = [
  "Business Website",
  "E-commerce / Product Catalog",
  "SaaS / Web Application",
  "Admin Dashboard / Internal Tool",
  "Frontend Engineering Contract",
  "Full-Time Role Opportunity",
  "Other",
] as const;

const budgetRanges = [
  "Prefer to discuss",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
  "Full-time compensation",
] as const;

export default function Contact() {
  const { ref } = useSectionInView("Contact", 0.2);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 sm:py-28 scroll-mt-20 bg-surface/40"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column: editorial invitation & direct links */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="editorial-label mb-3 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-5 bg-accent"
                />
                Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.08] tracking-tightest text-ink">
                Let&apos;s build something thoughtful together.
              </h2>
              <p className="mt-5 text-base text-ink-muted leading-relaxed">
                Have a website, SaaS interface, or frontend engineering role in
                mind? Share a few details and I&apos;ll respond directly.
              </p>

              <div className="mt-10 space-y-5 border-t border-line pt-8">
                <div>
                  <p className="editorial-label mb-1.5">Email</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-base font-medium text-ink hover:text-accent transition-colors break-all"
                    >
                      {SITE.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-elevated px-2.5 py-1 text-xs text-ink-muted hover:text-ink hover:border-ink/40 transition-colors"
                    >
                      {copied ? (
                        <>
                          <FiCheck size={12} className="text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <FiCopy size={12} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="editorial-label mb-1.5">Phone</p>
                  <a
                    href={SITE.phoneHref}
                    className="text-base font-medium text-ink hover:text-accent transition-colors"
                  >
                    {SITE.phone}
                  </a>
                </div>

                <div>
                  <p className="editorial-label mb-2">Profiles &amp; Resume</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <a
                      href={SITE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                    >
                      <BsLinkedin size={14} />
                      LinkedIn
                    </a>
                    <a
                      href={SITE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                    >
                      <BsGithub size={14} />
                      GitHub
                    </a>
                    <Link
                      href="/resume"
                      className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                    >
                      <HiMail size={15} className="hidden" />
                      Resume PDF
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: project inquiry form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-2xl border border-line bg-surface-elevated p-6 sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-10 text-center"
                >
                  <HiCheckCircle
                    size={40}
                    className="mx-auto text-emerald-600 dark:text-emerald-400"
                  />
                  <h3 className="mt-4 font-display text-2xl font-medium text-ink">
                    Inquiry received
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-ink-muted max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. I&apos;ve received your message
                    and will follow up at the email address you provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage(null);
                    }}
                    className="btn-secondary mt-7"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  className="space-y-5"
                  action={async (formData) => {
                    setErrorMessage(null);
                    const { error } = await sendEmail(formData);

                    if (error) {
                      setErrorMessage(error);
                      toast.error(error, { duration: 6000 });
                      return;
                    }

                    setSubmitted(true);
                    toast.success("Inquiry sent successfully.");
                    formRef.current?.reset();
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="senderName"
                        className="block text-xs font-medium uppercase tracking-wider text-ink-muted mb-2"
                      >
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="senderName"
                        name="senderName"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="senderEmail"
                        className="block text-xs font-medium uppercase tracking-wider text-ink-muted mb-2"
                      >
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="senderEmail"
                        name="senderEmail"
                        type="email"
                        required
                        maxLength={500}
                        autoComplete="email"
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-xs font-medium uppercase tracking-wider text-ink-muted mb-2"
                      >
                        Project type <span className="text-accent">*</span>
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        defaultValue="Business Website"
                        className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                      >
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budgetRange"
                        className="block text-xs font-medium uppercase tracking-wider text-ink-muted mb-2"
                      >
                        Budget range{" "}
                        <span className="normal-case tracking-normal opacity-75">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        defaultValue="Prefer to discuss"
                        className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none transition-colors"
                      >
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium uppercase tracking-wider text-ink-muted mb-2"
                    >
                      Project details or message{" "}
                      <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      maxLength={5000}
                      placeholder="Tell me about your goals, timeline, or the role you're hiring for..."
                      className="w-full rounded-lg border border-line bg-paper p-4 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-lg border border-accent/40 bg-accent-soft px-4 py-3 text-sm text-ink"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <SubmitBtn />
                    <p className="text-xs text-ink-muted">
                      Sent directly to my inbox. No third-party tracking.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
