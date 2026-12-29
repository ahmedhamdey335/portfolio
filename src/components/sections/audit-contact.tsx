"use client";

import React, { useId, useMemo, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site-config";
import type { ServiceId } from "@/content/dictionaries";
import {
  buildMailtoUrl,
  buildWhatsappUrl,
  formatInquiryMessage,
} from "@/lib/inquiry";

interface AuditContactProps {
  selectedService: ServiceId;
  onChangeService: (serviceId: ServiceId) => void;
}

const serviceOrder: readonly ServiceId[] = [
  "ecommerce",
  "operations",
  "websites",
  "growth",
];

export function AuditContact({
  selectedService,
  onChangeService,
}: AuditContactProps) {
  const { locale, dict } = useApp();
  const baseId = useId();

  const [businessTypeIndex, setBusinessTypeIndex] = useState(0);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedBusinessType =
    dict.contact.businessTypes[businessTypeIndex] ??
    dict.contact.businessTypes[0];
  const selectedGoalText = dict.contact.goals[selectedService];

  const message = useMemo(
    () =>
      formatInquiryMessage({
        locale,
        businessType: selectedBusinessType,
        goal: selectedGoalText,
        name,
        businessName,
        notes,
      }),
    [locale, selectedBusinessType, selectedGoalText, name, businessName, notes]
  );

  const whatsappUrl = buildWhatsappUrl(siteConfig.contact.whatsappNumber, message);
  const mailtoUrl = buildMailtoUrl(
    siteConfig.contact.email,
    locale,
    businessName,
    message
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const targetUrl = whatsappUrl ?? mailtoUrl;
    if (whatsappUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = targetUrl;
    }
  };

  return (
    <section
      id="audit"
      aria-labelledby="audit-heading"
      className="border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[var(--accent-warm)] uppercase">
            {dict.contact.eyebrow}
          </p>
          <h2
            id="audit-heading"
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {dict.contact.heading}
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            {dict.contact.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Guided Inquiry Form */}
          <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h3
              id={`${baseId}-form-title`}
              className="font-display text-2xl font-semibold text-[var(--text-primary)]"
            >
              {dict.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              {dict.contact.formSubtitle}
            </p>

            <form
              aria-labelledby={`${baseId}-form-title`}
              onSubmit={handleSubmit}
              className="mt-7 space-y-6"
            >
              {/* Business Type Radio Group */}
              <fieldset>
                <legend className="text-sm font-semibold text-[var(--text-primary)]">
                  {dict.contact.businessTypeLabel}
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {dict.contact.businessTypes.map((typeLabel, idx) => {
                    const inputId = `${baseId}-biz-${idx}`;
                    const checked = businessTypeIndex === idx;
                    return (
                      <div key={typeLabel} className="relative">
                        <input
                          type="radio"
                          id={inputId}
                          name="businessType"
                          value={typeLabel}
                          checked={checked}
                          onChange={() => setBusinessTypeIndex(idx)}
                          className="visually-hidden peer"
                        />
                        <label
                          htmlFor={inputId}
                          className={`flex min-h-12 cursor-pointer items-center rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-primary)] ${
                            checked
                              ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {typeLabel}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              {/* Priority Goal Radio Group */}
              <fieldset>
                <legend className="text-sm font-semibold text-[var(--text-primary)]">
                  {dict.contact.goalLabel}
                </legend>
                <div className="mt-3 space-y-2.5">
                  {serviceOrder.map((serviceId) => {
                    const inputId = `${baseId}-goal-${serviceId}`;
                    const checked = selectedService === serviceId;
                    return (
                      <div key={serviceId} className="relative">
                        <input
                          type="radio"
                          id={inputId}
                          name="priorityGoal"
                          value={serviceId}
                          checked={checked}
                          onChange={() => onChangeService(serviceId)}
                          className="visually-hidden peer"
                        />
                        <label
                          htmlFor={inputId}
                          className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-primary)] ${
                            checked
                              ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              checked
                                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]"
                                : "border-[var(--border-strong)]"
                            }`}
                            aria-hidden="true"
                          >
                            {checked && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary-ink)]" />
                            )}
                          </span>
                          <span>{dict.contact.goals[serviceId]}</span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              {/* Name & Business Name */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`${baseId}-name`}
                    className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    {dict.contact.nameLabel}
                  </label>
                  <input
                    id={`${baseId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={dict.contact.namePlaceholder}
                    className="audit-input"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${baseId}-business`}
                    className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    {dict.contact.businessNameLabel}
                  </label>
                  <input
                    id={`${baseId}-business`}
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={dict.contact.businessNamePlaceholder}
                    className="audit-input"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor={`${baseId}-notes`}
                  className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {dict.contact.notesLabel}
                </label>
                <textarea
                  id={`${baseId}-notes`}
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={dict.contact.notesPlaceholder}
                  className="audit-input min-h-24 resize-y"
                />
              </div>

              {/* Live Message Preview */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {dict.contact.previewLabel}
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[var(--text-primary)]">
                  {message}
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                {whatsappUrl ? (
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-ink)] shadow-xs transition-colors hover:bg-[var(--accent-primary-hover)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.contact.sendWhatsapp}</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[var(--accent-primary-ink)] shadow-xs transition-colors hover:bg-[var(--accent-primary-hover)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.contact.sendEmail}</span>
                  </button>
                )}

                {whatsappUrl && (
                  <a
                    href={mailtoUrl}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.contact.sendEmail}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  {copied ? (
                    <Check
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? dict.contact.copiedFeedback
                      : dict.contact.copyMessage}
                  </span>
                </button>
              </div>

              <p role="status" aria-live="polite" className="sr-only">
                {copied ? dict.contact.copiedFeedback : ""}
              </p>

              {!whatsappUrl && (
                <p className="text-xs text-[var(--text-muted)]">
                  {dict.contact.whatsappSetupNote}
                </p>
              )}
            </form>
          </div>

          {/* Direct Contact Panel */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {dict.contact.directTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                {dict.contact.directSubtitle}
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {dict.contact.emailCardLabel}
                      </p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-muted)]">
                          {dict.contact.whatsappCardLabel}
                        </p>
                        <p
                          dir="ltr"
                          className="text-start text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 p-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {dict.contact.whatsappCardLabel}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {dict.contact.whatsappPendingValue}
                      </p>
                    </div>
                  </div>
                )}

                {siteConfig.contact.phoneHref && (
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-muted)]">
                          {dict.contact.phoneCardLabel}
                        </p>
                        <p
                          dir="ltr"
                          className="text-start text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  </a>
                )}

                {siteConfig.contact.linkedinUrl && (
                  <a
                    href={siteConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                        <Linkedin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-muted)]">
                          {dict.contact.linkedinCardLabel}
                        </p>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          {siteConfig.brandName[locale]}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  </a>
                )}

                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-muted)]">
                        {dict.contact.githubCardLabel}
                      </p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        github.com/ahmedhamdey335
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--text-muted)]">
                <Clock
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{dict.contact.responseExpectation}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
