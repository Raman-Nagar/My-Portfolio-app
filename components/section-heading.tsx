import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "between";
  action?: React.ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "between"
          ? "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          : "max-w-2xl mb-12"
      }
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="editorial-label mb-3 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-5 bg-accent"
            />
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.1] tracking-tightest text-ink">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base text-ink-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
