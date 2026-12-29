"use client";

import React from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  Globe,
  LayoutDashboard,
  ShoppingBag,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import type { ServiceId } from "@/content/dictionaries";

interface ServicesProps {
  onSelectService: (serviceId: ServiceId) => void;
}

const serviceIcons: Record<ServiceId, React.ComponentType<{ className?: string }>> = {
  ecommerce: ShoppingBag,
  operations: LayoutDashboard,
  websites: Globe,
  growth: BarChart3,
};

export function Services({ onSelectService }: ServicesProps) {
  const { dict } = useApp();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)] uppercase">
            {dict.services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {dict.services.heading}
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            {dict.services.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {dict.services.pillars.map((pillar) => {
            const Icon = serviceIcons[pillar.id];
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-xs transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tracking-wider text-[var(--accent-warm)] uppercase">
                      {pillar.eyebrow}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pillar.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                  <p className="text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {dict.services.bestForLabel}:{" "}
                    </span>
                    {pillar.bestFor}
                  </p>

                  <a
                    href="#audit"
                    onClick={() => onSelectService(pillar.id)}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-primary-hover)]"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
