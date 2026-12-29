"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";

export function About() {
  const { dict } = useApp();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)] uppercase">
              {dict.about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {dict.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
              {dict.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {dict.about.principlesTitle}
              </h3>

              <ul className="mt-5 space-y-4">
                {dict.about.principles.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
