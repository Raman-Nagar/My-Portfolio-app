"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { links, SITE } from "@/lib/data";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [menuOpen]);

  const handleLinkClick = (name: (typeof links)[number]["name"]) => {
    setActiveSection(name);
    setTimeOfLastClick(Date.now());
    setMenuOpen(false);
  };

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-paper/95 backdrop-blur-sm border-b border-line"
          : "bg-paper/80 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6 sm:px-10">
        {/* Brand wordmark */}
        <Link
          href="/"
          onClick={() => isHome && handleLinkClick("Home")}
          className="font-display text-lg font-semibold tracking-tight text-ink hover:text-accent transition-colors"
        >
          {SITE.name}
          <span className="text-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {links.map((link) => {
            const href = isHome ? link.hash : `/${link.hash}`;
            const isActive = isHome && activeSection === link.name;
            return (
              <Link
                key={link.hash}
                href={href}
                onClick={() => isHome && handleLinkClick(link.name)}
                aria-current={isActive ? "true" : undefined}
                className={clsx(
                  "text-sm transition-colors relative py-1",
                  isActive
                    ? "text-ink font-medium"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {link.name}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right action */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href={isHome ? "#contact" : "/#contact"}
            onClick={() => isHome && handleLinkClick("Contact")}
            className="text-sm font-medium text-ink border-b border-ink/40 pb-0.5 hover:border-accent hover:text-accent transition-colors"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-elevated text-ink hover:border-ink/40 transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-line bg-paper px-6 py-5 shadow-lg"
        >
          <ul className="flex flex-col divide-y divide-line">
            {links.map((link) => {
              const href = isHome ? link.hash : `/${link.hash}`;
              const isActive = isHome && activeSection === link.name;
              return (
                <li key={link.hash}>
                  <Link
                    href={href}
                    onClick={() => isHome && handleLinkClick(link.name)}
                    aria-current={isActive ? "true" : undefined}
                    className={clsx(
                      "flex items-center justify-between py-3.5 text-base transition-colors",
                      isActive
                        ? "text-accent font-medium"
                        : "text-ink hover:text-accent"
                    )}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <Link
              href={isHome ? "#contact" : "/#contact"}
              onClick={() => isHome && handleLinkClick("Contact")}
              className="btn-primary w-full"
            >
              Start a Project
            </Link>
            <Link
              href="/resume"
              onClick={() => setMenuOpen(false)}
              className="btn-secondary w-full"
            >
              View Resume
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
