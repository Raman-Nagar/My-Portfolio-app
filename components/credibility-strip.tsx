import React from "react";
import { credibilityItems } from "@/lib/data";

export default function CredibilityStrip() {
  return (
    <section
      aria-label="Core credentials"
      className="border-y border-line bg-surface/50"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-10">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {credibilityItems.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="editorial-label mb-2">{item.label}</dt>
              <dd className="font-display text-xl sm:text-2xl font-medium text-ink tracking-tight">
                {item.value}
              </dd>
              <dd className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
