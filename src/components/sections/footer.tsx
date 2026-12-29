"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site-config";

export function Footer() {
  const { locale, dict, toggleLocale } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display text-sm font-semibold text-[var(--accent-primary)]">
                {siteConfig.monogram}
              </span>
              <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                {siteConfig.brandName[locale]}
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-sm text-[var(--text-muted)]">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
            <a href="#services" className="hover:text-[var(--text-primary)]">
              {dict.nav.services}
            </a>
            <a href="#case-studies" className="hover:text-[var(--text-primary)]">
              {dict.nav.caseStudies}
            </a>
            <a href="#process" className="hover:text-[var(--text-primary)]">
              {dict.nav.process}
            </a>
            <a href="#audit" className="hover:text-[var(--text-primary)]">
              {dict.nav.cta}
            </a>
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{locale === "en" ? "العربية" : "English"}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.brandName[locale]}. {dict.footer.rights}
          </p>
          <p>{siteConfig.location[locale]}</p>
        </div>
      </div>
    </footer>
  );
}
