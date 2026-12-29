"use client";

import React from "react";
import { ArrowRight, CheckCircle2, MapPin, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site-config";

export function Hero() {
  const { locale, dict } = useApp();

  return (
    <section
      id="top"
      className="hero-backdrop relative border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Value Proposition */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-primary)] shadow-xs">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{siteConfig.availability[locale]}</span>
            </div>

            <p className="mt-6 text-sm font-semibold tracking-wide text-[var(--accent-warm)] uppercase">
              {dict.hero.eyebrow}
            </p>

            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              {dict.hero.headline}
              <span className="text-[var(--accent-primary)]">
                {dict.hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {dict.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#audit"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-ink)] shadow-sm transition-colors hover:bg-[var(--accent-primary-hover)] sm:text-base"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#case-studies"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] sm:text-base"
              >
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-2">
              {dict.hero.trustStrip.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-muted)]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean Editorial Studio Identity Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8">
              <div
                className="pointer-events-none absolute -top-16 -end-16 h-44 w-44 rounded-full bg-[var(--accent-soft)] opacity-70 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div className="flex items-center gap-3.5">
                    {siteConfig.avatarPath ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${siteConfig.avatarPath}`}
                        alt={siteConfig.brandName[locale]}
                        className="h-14 w-14 rounded-2xl object-cover border border-[var(--border-subtle)]"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary)] font-display text-xl font-semibold text-[var(--accent-primary-ink)]">
                        {siteConfig.monogram}
                      </div>
                    )}
                    <div>
                      <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {siteConfig.brandName[locale]}
                      </p>
                      <p className="text-xs font-medium text-[var(--accent-warm)]">
                        {dict.hero.cardRoleLabel}
                      </p>
                    </div>
                  </div>
                  <Sparkles
                    className="h-5 w-5 shrink-0 text-[var(--accent-warm)]"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="font-display mt-5 text-xl font-semibold leading-snug text-[var(--text-primary)]">
                  {dict.hero.cardHeading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {dict.hero.cardSummary}
                </p>

                <dl className="mt-6 space-y-3">
                  {dict.hero.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3"
                    >
                      <dt className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.location[locale]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
