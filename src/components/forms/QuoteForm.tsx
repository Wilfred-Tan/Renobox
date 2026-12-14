"use client";

import { useState, type FormEvent } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/Button";
import { whatsappHref } from "@/lib/data/site";

const budgetRanges = [
  "Under $20,000",
  "$20,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "Above $250,000",
];

const timelines = [
  "As soon as possible",
  "Within 1–3 months",
  "3–6 months",
  "Just exploring for now",
];

// Shown for commercial and design-firm enquiries only — what a main
// contractor needs to scope a brand's job. All optional.
const drawingsStatuses = [
  "Yes — drawings are ready",
  "In progress with our designer",
  "No — we'll need design support",
];

const inputClass =
  "w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";

const fileInputClass =
  "w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm text-muted transition-colors file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-gold file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink file:transition-colors hover:file:bg-gold-bright focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";

const MAX_ATTACHMENTS_BYTES = 8 * 1024 * 1024;

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [projectType, setProjectType] = useState("");
  const isFurniture = projectType === "furniture";
  const isCommercial = projectType === "commercial" || projectType === "id-partnership";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const formData = new FormData(event.currentTarget);

    const files = formData
      .getAll("referenceFiles")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    if (totalSize > MAX_ATTACHMENTS_BYTES) {
      setSubmitError("Your attached files are too large — please keep the total under 8MB.");
      return;
    }

    setSubmitting(true);
    try {
      let response: Response;
      try {
        response = await fetch("/api/enquiry", { method: "POST", body: formData });
      } catch {
        throw new Error(
          "Network error — please check your connection and try again, or reach us directly on WhatsApp.",
        );
      }

      let result: { error?: string } = {};
      try {
        result = await response.json();
      } catch {
        // Non-JSON response body (e.g. a server error page) — fall through to the generic message below.
      }

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again or contact us directly.");
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 border border-ink/10 bg-paper-dim px-8 py-16 text-center">
        <CheckCircleIcon className="h-12 w-12 text-gold-deep" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-semibold text-ink">Enquiry received</h3>
        <p className="max-w-sm text-muted">
          Thank you — a member of our team will get back to you within one business day. For
          anything urgent, reach us directly on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="website_confirm">Leave this field empty</label>
        <input id="website_confirm" name="website_confirm" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field label="Full Name" htmlFor="name">
        <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} />
      </Field>
      <Field label="Phone Number" htmlFor="phone">
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
      </Field>
      <Field label="Email" htmlFor="email" className="sm:col-span-2">
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field label="Project Type" htmlFor="projectType">
        <select
          id="projectType"
          name="projectType"
          required
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>
            Select one
          </option>
          <option value="commercial">Commercial Fit-Out</option>
          <option value="id-partnership">Interior Design Firm Partnership</option>
          <option value="furniture">Bespoke Furniture</option>
          <option value="residential">Residential Renovation</option>
        </select>
      </Field>
      <Field label="Estimated Budget" htmlFor="budget">
        {isFurniture ? (
          <input
            id="budget"
            name="budget"
            type="text"
            required
            placeholder="e.g. $3,000 – $6,000"
            className={inputClass}
          />
        ) : (
          <select id="budget" name="budget" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select a range
            </option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        )}
      </Field>
      {isCommercial && (
        <>
          <Field label="Company / Brand (optional)" htmlFor="companyName">
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              className={inputClass}
            />
          </Field>
          <Field label="Number of Outlets (optional)" htmlFor="outlets">
            <input
              id="outlets"
              name="outlets"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 1, or 3 this year"
              className={inputClass}
            />
          </Field>
          <Field label="Drawings Ready? (optional)" htmlFor="drawingsStatus">
            <select id="drawingsStatus" name="drawingsStatus" defaultValue="" className={inputClass}>
              <option value="">Select one</option>
              {drawingsStatuses.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Target Opening Date (optional)" htmlFor="openingDate">
            <input
              id="openingDate"
              name="openingDate"
              type="text"
              placeholder="e.g. March 2027"
              className={inputClass}
            />
          </Field>
        </>
      )}
      <Field label="Timeline" htmlFor="timeline" className="sm:col-span-2">
        <select id="timeline" name="timeline" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            When are you looking to start?
          </option>
          {timelines.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Tell us about your project" htmlFor="message" className="sm:col-span-2">
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={inputClass}
          placeholder={
            isFurniture
              ? "What you'd like made (e.g. dining table, wardrobe, TV console), materials and finishes you have in mind, and dimensions if you know them…"
              : isCommercial
                ? "Unit location and size, scope of works, and anything else we should know…"
                : "Space type, size, what you're hoping to achieve…"
          }
        />
      </Field>
      {(isFurniture || isCommercial) && (
        <Field
          label={
            isCommercial
              ? "Drawings or Brand Guidelines (optional)"
              : "Reference Photos, Renders or Dimensions (optional)"
          }
          htmlFor="referenceFiles"
          className="sm:col-span-2"
        >
          <input
            id="referenceFiles"
            name="referenceFiles"
            type="file"
            multiple
            accept="image/*,.pdf"
            className={fileInputClass}
          />
          <p className="mt-2 text-sm text-muted">
            {isCommercial
              ? "Layout plans, elevations, or brand guidelines help us quote accurately. Images or PDFs, up to 8MB in total — larger sets can follow by email."
              : "Photos of pieces you like, or any renders and measured drawings you already have, help us quote accurately."}
          </p>
        </Field>
      )}
      {submitError && (
        <div className="sm:col-span-2">
          <p className="text-sm text-destructive" role="alert">
            {submitError} Need it urgent?{" "}
            <a href={whatsappHref} className="underline">
              Message us on WhatsApp
            </a>
            .
          </p>
        </div>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
          {submitting ? "Sending…" : "Send Enquiry"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
