"use client";

import React, { useId, useState } from "react";
import {
  ChevronDown,
  Code2,
  ExternalLink,
  ShieldCheck,
  Store,
  Users,
  Wrench,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site-config";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const giftopiaImages = [
  `${basePath}/images/giftopia/hero-necklaces.png`,
  `${basePath}/images/giftopia/pearl-tray.png`,
  `${basePath}/images/giftopia/ocean-notebook.png`,
  `${basePath}/images/giftopia/black-gold-keychain.png`,
] as const;

export function CaseStudies() {
  const { dict } = useApp();
  const [giftopiaView, setGiftopiaView] = useState<"customer" | "staff">(
    "customer"
  );
  const baseId = useId();

  const { giftopia, ecommerce } = dict.caseStudies;
  const activeGiftopiaFlow =
    giftopiaView === "customer" ? giftopia.customerFlow : giftopia.staffFlow;

  const roleIcons = [Store, Users, ShieldCheck];

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/45"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)] uppercase">
            {dict.caseStudies.eyebrow}
          </p>
          <h2
            id="case-studies-heading"
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {dict.caseStudies.heading}
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            {dict.caseStudies.subheading}
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {/* Case Study 1: Giftopia Flagship */}
          <article className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm">
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-full bg-[var(--accent-warm-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-warm)]">
                  {giftopia.badge}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={siteConfig.projects.giftopiaLiveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-primary-ink)] transition-colors hover:bg-[var(--accent-primary-hover)] sm:text-sm"
                  >
                    <span>{dict.caseStudies.liveDemoLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.projects.giftopiaRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.caseStudies.sourceCodeLabel}</span>
                  </a>
                </div>
              </div>

              <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {giftopia.title}
              </h3>
              <p className="mt-2.5 max-w-3xl text-base text-[var(--text-muted)]">
                {giftopia.subtitle}
              </p>

              {/* Real Catalog Visuals from Giftopia */}
              <div className="mt-7">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                  {giftopiaImages.map((src, idx) => (
                    <div
                      key={src}
                      className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] aspect-square"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={giftopia.galleryAlts[idx] ?? "Giftopia product"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-xs text-[var(--text-muted)]">
                  {giftopia.galleryCaption}
                </p>
              </div>

              {/* Problem & Delivered Outcome */}
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <p className="text-xs font-semibold tracking-wider text-[var(--accent-warm)] uppercase">
                    {giftopia.challengeLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {giftopia.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-soft)]/50 p-5">
                  <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                    {giftopia.outcomeLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {giftopia.outcome}
                  </p>
                </div>
              </div>

              {/* Interactive Customer vs Staff Operations Switcher */}
              <div className="mt-8">
                <div
                  role="tablist"
                  aria-label={giftopia.title}
                  className="inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1.5"
                >
                  <button
                    id={`${baseId}-giftopia-customer`}
                    type="button"
                    role="tab"
                    aria-selected={giftopiaView === "customer"}
                    aria-controls={`${baseId}-giftopia-panel`}
                    onClick={() => setGiftopiaView("customer")}
                    className={`min-h-10 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                      giftopiaView === "customer"
                        ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {giftopia.customerTab}
                  </button>
                  <button
                    id={`${baseId}-giftopia-staff`}
                    type="button"
                    role="tab"
                    aria-selected={giftopiaView === "staff"}
                    aria-controls={`${baseId}-giftopia-panel`}
                    onClick={() => setGiftopiaView("staff")}
                    className={`min-h-10 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                      giftopiaView === "staff"
                        ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {giftopia.staffTab}
                  </button>
                </div>

                <div
                  id={`${baseId}-giftopia-panel`}
                  role="tabpanel"
                  aria-labelledby={
                    giftopiaView === "customer"
                      ? `${baseId}-giftopia-customer`
                      : `${baseId}-giftopia-staff`
                  }
                  className="mt-5 grid gap-4 sm:grid-cols-2"
                >
                  {activeGiftopiaFlow.map((step, index) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent-primary)]">
                          {index + 1}
                        </span>
                        <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                          {step.title}
                        </h4>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subtle Technical Disclosure (Native <details>) */}
              <details className="tech-disclosure mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3.5">
                <summary className="flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                  <ChevronDown
                    className="disclosure-chevron h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-200"
                    aria-hidden="true"
                  />
                  <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.caseStudies.underTheHoodLabel}</span>
                </summary>
                <div className="pt-3.5 pb-1">
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {giftopia.techSummary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {giftopia.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          </article>

          {/* Case Study 2: Multi-Role E-Commerce Platform */}
          <article className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm">
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                  {ecommerce.badge}
                </span>
                <a
                  href={siteConfig.projects.ecommerceRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.caseStudies.sourceCodeLabel}</span>
                </a>
              </div>

              <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {ecommerce.title}
              </h3>
              <p className="mt-2.5 max-w-3xl text-base text-[var(--text-muted)]">
                {ecommerce.subtitle}
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <p className="text-xs font-semibold tracking-wider text-[var(--accent-warm)] uppercase">
                    {ecommerce.challengeLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {ecommerce.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-soft)]/50 p-5">
                  <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                    {ecommerce.outcomeLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {ecommerce.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {ecommerce.rolesHeading}
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {ecommerce.roles.map((roleItem, idx) => {
                    const RoleIcon = roleIcons[idx] ?? Store;
                    return (
                      <div
                        key={roleItem.role}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                            <RoleIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                            {roleItem.role}
                          </h4>
                        </div>
                        <p className="mt-2.5 text-xs font-medium text-[var(--text-muted)]">
                          {roleItem.summary}
                        </p>
                        <ul className="mt-3.5 space-y-2 border-t border-[var(--border-subtle)] pt-3.5 text-sm text-[var(--text-primary)]">
                          {roleItem.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              <details className="tech-disclosure mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3.5">
                <summary className="flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                  <ChevronDown
                    className="disclosure-chevron h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-200"
                    aria-hidden="true"
                  />
                  <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.caseStudies.underTheHoodLabel}</span>
                </summary>
                <div className="pt-3.5 pb-1">
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {ecommerce.techSummary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ecommerce.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
