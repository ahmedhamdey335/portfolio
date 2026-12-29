"use client";

import React, { useId, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";

export function BeforeAfter() {
  const { dict } = useApp();
  const [mode, setMode] = useState<"before" | "after">("after");
  const baseId = useId();

  const isAfter = mode === "after";
  const items = isAfter
    ? dict.beforeAfter.afterItems
    : dict.beforeAfter.beforeItems;

  return (
    <section
      aria-labelledby={`${baseId}-heading`}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)] uppercase">
              {dict.beforeAfter.eyebrow}
            </p>
            <h2
              id={`${baseId}-heading`}
              className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {dict.beforeAfter.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              {dict.beforeAfter.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={dict.beforeAfter.eyebrow}
            className="inline-flex self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1 shadow-xs lg:self-auto"
          >
            <button
              id={`${baseId}-tab-before`}
              type="button"
              role="tab"
              aria-selected={!isAfter}
              aria-controls={`${baseId}-panel`}
              onClick={() => setMode("before")}
              className={`min-h-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                !isAfter
                  ? "bg-[var(--danger-soft)] text-[var(--danger-ink)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {dict.beforeAfter.beforeTab}
            </button>
            <button
              id={`${baseId}-tab-after`}
              type="button"
              role="tab"
              aria-selected={isAfter}
              aria-controls={`${baseId}-panel`}
              onClick={() => setMode("after")}
              className={`min-h-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isAfter
                  ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {dict.beforeAfter.afterTab}
            </button>
          </div>
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={
            isAfter ? `${baseId}-tab-after` : `${baseId}-tab-before`
          }
          className="mt-10 grid gap-5 sm:grid-cols-2"
        >
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xs transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isAfter
                      ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                      : "bg-[var(--danger-soft)] text-[var(--danger-ink)]"
                  }`}
                >
                  {isAfter ? (
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isAfter
                        ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        : "bg-[var(--danger-soft)] text-[var(--danger-ink)]"
                    }`}
                  >
                    {isAfter
                      ? dict.beforeAfter.afterBadge
                      : dict.beforeAfter.beforeBadge}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
