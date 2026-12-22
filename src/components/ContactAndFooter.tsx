import React, { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { CONTENT, SECTIONS } from "../data/content";
import {
  ARCHIVE_ENTRY_CONFIRMED_KEY,
  validateContactForm,
  type ContactFormValues,
} from "../utils/archive";
import { FiligreeCorners, MbgSeal, SectionHeader } from "./Ornaments";
import { ContactIcon } from "./TechIcons";

interface ContactAndFooterProps {
  reducedEffects: boolean;
  onToggleReducedEffects: () => void;
  onScrollTop: () => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactAndFooter({
  reducedEffects,
  onToggleReducedEffects,
  onScrollTop,
}: ContactAndFooterProps) {
  const contactMeta = SECTIONS[7];
  const contact = CONTENT.profile.contact;
  const envEndpoint =
    (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || "";
  const endpoint = (envEndpoint || contact.formEndpoint || "").trim();

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<"name" | "email" | "subject" | "message", string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [sealed, setSealed] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [cooldownSec, setCooldownSec] = useState(0);
  const [copiedContact, setCopiedContact] = useState<"email" | "mobile" | null>(
    null
  );
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSec]);

  useEffect(() => {
    if (!copiedContact) return;
    const timer = window.setTimeout(() => setCopiedContact(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedContact]);

  const copyContactDetail = async (
    value: string,
    field: "email" | "mobile"
  ) => {
    setCopyError(null);
    setCopiedContact(null);

    if (!navigator.clipboard?.writeText) {
      setCopyError("Clipboard access is unavailable. Please copy the detail manually.");
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(field);
    } catch {
      setCopyError("Could not copy this detail. Please copy it manually.");
    }
  };

  const handleChange =
    (field: keyof ContactFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = e.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      setSubmitError(null);
      setSealed(false);
      if (field !== "website" && errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || cooldownSec > 0) return;

    setSubmitError(null);

    const validation = validateContactForm(values);
    if (validation.isBotTrap) {
      // Quietly acknowledge without dispatching
      setSealed(true);
      setValues(INITIAL_VALUES);
      setCooldownSec(5);
      return;
    }

    if (!validation.valid) {
      setErrors(validation.errors);
      setSealed(false);
      return;
    }

    setErrors({});
    setSealed(false);

    if (
      !endpoint ||
      endpoint.toLowerCase().startsWith("mailto:") ||
      endpoint.includes("YOUR_FORM_ID")
    ) {
      setSubmitError(
        "The contact form endpoint is not configured yet. Please email me directly."
      );
      return;
    }

    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: `Portfolio inquiry: ${values.subject.trim()}`,
          message: values.message.trim(),
          _gotcha: values.website,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 429) {
          setSubmitError(
            "Too many messages sent recently. Please wait a moment and try again."
          );
          return;
        }

        const fieldMessage = Array.isArray(data?.errors)
          ? data.errors
              .map((err: { message?: string }) => err?.message)
              .filter(Boolean)
              .join(" ")
          : null;

        setSubmitError(
          fieldMessage ||
            data?.error ||
            "Unable to send your message right now. Please try again."
        );
        return;
      }

      setSealed(true);
      setValues(INITIAL_VALUES);
      setCooldownSec(10);

      try {
        window.sessionStorage.removeItem(ARCHIVE_ENTRY_CONFIRMED_KEY);
      } catch {
        // Storage cleanup is optional.
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setSubmitError("Request timed out. Please try again.");
      } else {
        setSubmitError(
          "Network error while sending. Please check your internet connection and try again."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* ========================================================
          SECTION VIII — GET IN TOUCH (THE CLOSING PAGE)
          ======================================================== */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="archival-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader
            id={contactMeta.id}
            roman={contactMeta.roman}
            title={contactMeta.title}
            subtitle={contactMeta.subtitle}
            reducedEffects={reducedEffects}
          />

          <div className="imperial-frame">
            <div className="imperial-frame-inner p-6 sm:p-10 lg:p-12">
              <FiligreeCorners />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                {/* Left Column (5 cols): Direct Contact Rows & Socials (NO LinkedIn) */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <p className="font-cormorant italic text-xl sm:text-2xl text-[#F5CCA0] leading-relaxed">
                      {contact.intro}
                    </p>

                    <div className="mt-8 space-y-5">
                      <div className="flex items-center gap-3 border-b border-[#E8A872]/18 py-2 transition-colors hover:border-[#E8A872]/55">
                        <a
                          href={`mailto:${contact.email}`}
                          className="group flex min-w-0 flex-1 items-start gap-4"
                        >
                          <span className="mt-0.5 shrink-0">
                            <ContactIcon type="email" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872]">
                              Email
                            </span>
                            <span className="block break-all text-[15px] text-[#F7EFE6] transition-colors group-hover:text-[#FAD4AE]">
                              {contact.email}
                            </span>
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            void copyContactDetail(contact.email, "email")
                          }
                          aria-label={
                            copiedContact === "email"
                              ? "Email address copied"
                              : "Copy email address"
                          }
                          title={
                            copiedContact === "email"
                              ? "Copied"
                              : "Copy email address"
                          }
                          className="inline-flex min-h-[44px] min-w-[44px] px-2 shrink-0 items-center justify-center gap-1.5 rounded-full text-[#E8A872] transition-colors hover:bg-[#6E0D20]/40 hover:text-[#FAD4AE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAD4AE] cursor-pointer"
                        >
                          {copiedContact === "email" ? (
                            <>
                              <Check size={15} aria-hidden="true" />
                              <span className="font-mono-meta text-[9.5px] uppercase tracking-[0.14em] text-[#FAD4AE]">
                                Copied
                              </span>
                            </>
                          ) : (
                            <Copy size={16} aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-3 border-b border-[#E8A872]/18 py-2 transition-colors hover:border-[#E8A872]/55">
                        <a
                          href={contact.mobileHref}
                          className="group flex min-w-0 flex-1 items-start gap-4"
                        >
                          <span className="mt-0.5 shrink-0">
                            <ContactIcon type="mobile" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872]">
                              Mobile
                            </span>
                            <span className="block text-[15px] tabular-nums text-[#F7EFE6] transition-colors group-hover:text-[#FAD4AE]">
                              {contact.mobile}
                            </span>
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            void copyContactDetail(contact.mobile, "mobile")
                          }
                          aria-label={
                            copiedContact === "mobile"
                              ? "Mobile number copied"
                              : "Copy mobile number"
                          }
                          title={
                            copiedContact === "mobile"
                              ? "Copied"
                              : "Copy mobile number"
                          }
                          className="inline-flex min-h-[44px] min-w-[44px] px-2 shrink-0 items-center justify-center gap-1.5 rounded-full text-[#E8A872] transition-colors hover:bg-[#6E0D20]/40 hover:text-[#FAD4AE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAD4AE] cursor-pointer"
                        >
                          {copiedContact === "mobile" ? (
                            <>
                              <Check size={15} aria-hidden="true" />
                              <span className="font-mono-meta text-[9.5px] uppercase tracking-[0.14em] text-[#FAD4AE]">
                                Copied
                              </span>
                            </>
                          ) : (
                            <Copy size={16} aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {copyError && (
                        <p role="status" className="text-sm text-[#FAD4AE]">
                          {copyError}
                        </p>
                      )}

                      <div className="flex items-start gap-4 py-2 border-b border-[#E8A872]/18">
                        <span className="mt-0.5 shrink-0">
                          <ContactIcon type="location" />
                        </span>
                        <div>
                          <span className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872]">
                            Location
                          </span>
                          <span className="block text-[15px] text-[#F7EFE6]">
                            {contact.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Socials (Facebook, GitHub, Instagram — NO LinkedIn) */}
                  <div className="mt-8 pt-6 border-t border-[#E8A872]/20">
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872] mb-3.5">
                      Social Channels
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      {contact.socials.map((soc) => (
                        <a
                          key={soc.id}
                          href={soc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 border border-[#E8A872]/30 bg-[#120408]/75 text-[#F7EFE6] hover:-translate-y-0.5 hover:border-[#FAD4AE] hover:bg-[#5C0B1B]/35 hover:text-[#FAD4AE] transition-[transform,border-color,background-color,color] duration-200 font-mono-meta text-[11px] uppercase tracking-[0.14em]"
                        >
                          <ContactIcon type={soc.id} />
                          <span>{soc.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column (7 cols): Validated Underline-Only Form */}
                <div className="lg:col-span-7">
                  {sealed && (
                    <div
                      role="status"
                      aria-live="polite"
                      data-testid="wax-seal-confirmation"
                      className="mb-7 p-5 border border-[#E8A872]/65 bg-[#6E0D20]/35 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
                    >
                      <MbgSeal size={52} className="shrink-0" />
                      <div>
                        <p className="font-cinzel text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#FAD4AE]">
                          MESSAGE SENT
                        </p>
                        <p className="text-sm text-[#F7EFE6]/88 mt-1">
                          Thank you for your message. I will review your inquiry and respond as soon as possible.
                        </p>
                      </div>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="mb-6 p-4 border border-[#B81D3A] bg-[#2B060E] text-sm text-[#F7EFE6]"
                    >
                      <p>{submitError}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Hidden Honeypot (Formspree _gotcha) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="_gotcha"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={handleChange("website")}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872] mb-2"
                        >
                          Full Name <span aria-hidden="true">*</span>
                        </label>
                        <div className="editorial-input-wrap border-b border-[#E8A872]/35">
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            value={values.name}
                            onChange={handleChange("name")}
                            placeholder="Your full name"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "err-name" : undefined}
                            className="w-full min-h-[44px] py-2.5 bg-transparent text-[#F7EFE6] placeholder:text-[#BFA59B]/45 focus:outline-none text-[15px]"
                          />
                        </div>
                        {errors.name && (
                          <p
                            id="err-name"
                            role="alert"
                            className="mt-1.5 font-mono-meta text-[11px] text-[#FAD4AE]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872] mb-2"
                        >
                          Email Address <span aria-hidden="true">*</span>
                        </label>
                        <div className="editorial-input-wrap border-b border-[#E8A872]/35">
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={values.email}
                            onChange={handleChange("email")}
                            placeholder="you@example.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "err-email" : undefined}
                            className="w-full min-h-[44px] py-2.5 bg-transparent text-[#F7EFE6] placeholder:text-[#BFA59B]/45 focus:outline-none text-[15px]"
                          />
                        </div>
                        {errors.email && (
                          <p
                            id="err-email"
                            role="alert"
                            className="mt-1.5 font-mono-meta text-[11px] text-[#FAD4AE]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872] mb-2"
                      >
                        Subject <span aria-hidden="true">*</span>
                      </label>
                      <div className="editorial-input-wrap border-b border-[#E8A872]/35">
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          required
                          value={values.subject}
                          onChange={handleChange("subject")}
                          placeholder="Project collaboration"
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={errors.subject ? "err-subject" : undefined}
                          className="w-full min-h-[44px] py-2.5 bg-transparent text-[#F7EFE6] placeholder:text-[#BFA59B]/45 focus:outline-none text-[15px]"
                        />
                      </div>
                      {errors.subject && (
                        <p
                          id="err-subject"
                          role="alert"
                          className="mt-1.5 font-mono-meta text-[11px] text-[#FAD4AE]"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872] mb-2"
                      >
                        Message <span aria-hidden="true">*</span>
                      </label>
                      <div className="editorial-input-wrap border-b border-[#E8A872]/35">
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          rows={4}
                          value={values.message}
                          onChange={handleChange("message")}
                          placeholder="Please share a few details about your inquiry or project..."
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "err-message" : undefined}
                          className="w-full py-2.5 bg-transparent text-[#F7EFE6] placeholder:text-[#BFA59B]/45 focus:outline-none text-[15px] resize-y"
                        />
                      </div>
                      {errors.message && (
                        <p
                          id="err-message"
                          role="alert"
                          className="mt-1.5 font-mono-meta text-[11px] text-[#FAD4AE]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={submitting || cooldownSec > 0}
                        className="cta-silk min-h-[46px] px-7 py-3 font-cinzel text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {submitting
                          ? "SENDING MESSAGE..."
                          : cooldownSec > 0
                          ? `WAIT ${cooldownSec}S`
                          : "SEND INQUIRY"}
                      </button>

                      <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#BFA59B]">
                        All fields required
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          COLOPHON FOOTER
          ======================================================== */}
      <footer className="relative z-10 border-t border-[#E8A872]/22 bg-[#070406]/95 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <MbgSeal size={42} className="shrink-0" />
            <div>
              <p className="font-cinzel text-xs sm:text-[13px] tracking-[0.1em] text-[#F5CCA0]">
                {CONTENT.footer.copyright}
              </p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#BFA59B] mt-1">
                {CONTENT.footer.colophon}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-4 py-2 border border-[#E8A872]/35 bg-[#120408] text-[#F5CCA0] hover:border-[#FAD4AE] hover:bg-[#6E0D20]/40 transition-colors font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.16em] cursor-pointer"
            >
              Print / PDF
            </button>

            <button
              type="button"
              onClick={onToggleReducedEffects}
              aria-pressed={reducedEffects}
              className={`min-h-[44px] px-4 py-2 border transition-colors font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.16em] cursor-pointer ${
                reducedEffects
                  ? "border-[#FAD4AE] bg-[#6E0D20]/60 text-[#FAD4AE]"
                  : "border-[#E8A872]/35 bg-[#120408] text-[#BFA59B] hover:border-[#FAD4AE] hover:text-[#F5CCA0]"
              }`}
            >
              {reducedEffects ? "Effects Reduced" : "Reduce effects"}
            </button>

            <button
              type="button"
              onClick={onScrollTop}
              className="min-h-[44px] px-4 py-2 border border-[#E8A872]/35 bg-[#120408] text-[#FAD4AE] hover:border-[#FAD4AE] hover:bg-[#6E0D20]/40 transition-colors font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.16em] cursor-pointer"
            >
              Top ↑
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}