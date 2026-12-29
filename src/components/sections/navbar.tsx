"use client";

import React, { useRef, useState } from "react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site-config";

export function Navbar() {
  const { locale, dict, toggleLocale, resolvedTheme, toggleTheme } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "#services", label: dict.nav.services },
    { href: "#case-studies", label: dict.nav.caseStudies },
    { href: "#process", label: dict.nav.process },
    { href: "#about", label: dict.nav.about },
  ];

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
      setDrawerOpen(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-primary-ink)]"
      >
        {dict.a11y.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-canvas)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-3 text-[var(--text-primary)]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display text-sm font-semibold tracking-tight text-[var(--accent-primary)] shadow-xs transition-colors group-hover:border-[var(--accent-primary)]">
              {siteConfig.monogram}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold tracking-tight">
                {siteConfig.brandName[locale]}
              </span>
              <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
                {siteConfig.title[locale]}
              </span>
            </span>
          </a>

          <nav
            aria-label={locale === "ar" ? "التنقل الرئيسي" : "Primary navigation"}
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={dict.a11y.toggleLanguage}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{locale === "en" ? "العربية" : "English"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                resolvedTheme === "dark"
                  ? dict.a11y.toggleThemeLight
                  : dict.a11y.toggleThemeDark
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--accent-warm)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              )}
            </button>

            <a
              href="#audit"
              className="hidden h-10 items-center rounded-full bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--accent-primary-ink)] shadow-xs transition-colors hover:bg-[var(--accent-primary-hover)] sm:inline-flex"
            >
              {dict.nav.cta}
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={dict.a11y.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label={locale === "ar" ? "قائمة التنقل" : "Navigation drawer"}
        onClose={() => setDrawerOpen(false)}
        onClick={handleBackdropClick}
        className="nav-drawer"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] font-display text-sm font-semibold text-[var(--accent-primary)]">
                  {siteConfig.monogram}
                </span>
                <span className="font-display text-base font-semibold">
                  {siteConfig.brandName[locale]}
                </span>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label={dict.a11y.closeMenu}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeDrawer}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5">
            <a
              href="#audit"
              onClick={closeDrawer}
              className="flex min-h-12 items-center justify-center rounded-full bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-primary-ink)]"
            >
              {dict.nav.cta}
            </a>
            <p className="text-center text-xs text-[var(--text-muted)]">
              {siteConfig.location[locale]}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
