import React from "react";
import Link from "next/link";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import { HiMail } from "react-icons/hi";
import { SITE } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-md">
            <Link
              href="/"
              className="font-display text-2xl font-medium tracking-tight text-ink"
            >
              {SITE.name}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
              Independent Frontend Engineer &amp; Web Developer specializing in
              React, Next.js, TypeScript, SaaS interfaces, and premium business
              websites.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link
              href="/#work"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Work
            </Link>
            <Link
              href="/#services"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Services
            </Link>
            <Link
              href="/#experience"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Experience
            </Link>
            <Link
              href="/resume"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Resume
            </Link>
            <Link
              href="/#contact"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            &copy; {year} {SITE.name}. {SITE.location}.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted hover:border-ink/40 hover:text-ink transition-colors"
            >
              <BsLinkedin size={14} />
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted hover:border-ink/40 hover:text-ink transition-colors"
            >
              <BsGithub size={15} />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted hover:border-ink/40 hover:text-ink transition-colors"
            >
              <HiMail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
