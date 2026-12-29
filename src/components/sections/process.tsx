"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";

export function Process() {
  const { dict } = useApp();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)] uppercase">
            {dict.process.eyebrow}
          </p>
          <h2
            id="process-heading"
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {dict.process.heading}
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            {dict.process.subheading}
          </p>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.process.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xs"
            >
              <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-base font-semibold text-[var(--accent-primary)]">
                {step.number}
              </span>
              <h3 className="font-display mt-5 text-lg font-semibold text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              className="h-5 w-5 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              {dict.process.guaranteesHeading}
            </h3>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.process.guarantees.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
