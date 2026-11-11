
"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";

type InquiryFormData = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  message: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const initialData: InquiryFormData = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  businessType: "",
  message: "",
};

const businessTypes = [
  "Hotel / Staycation",
  "Café / Restaurant",
  "Salon / Spa",
  "Retail / Local Shop",
  "Other",
];

const inputClass =
  "w-full min-h-12 rounded-control border border-[var(--border-strong)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/20 disabled:opacity-60";

export function InquiryForm() {
  const searchParams = useSearchParams();

  const product = searchParams.get("product") ?? "";
  const solution = searchParams.get("solution") ?? "";

  const [form, setForm] = useState<InquiryFormData>(initialData);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isSubmitting = status === "submitting";

  function updateField(
    field: keyof InquiryFormData,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          product,
          solution,
          website,
        }),
      });

      const result: {
        success?: boolean;
        error?: string;
      } = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.error ??
            "Unable to submit your inquiry. Please try again."
        );
      }

      setForm(initialData);
      setWebsite("");
      setStatus("success");
    } catch (error) {
      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-card border border-[var(--border)] bg-[var(--surface)] p-8 text-center sm:p-12"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--background-soft)]">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[var(--gold)]"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h2 className="mt-6 text-2xl font-semibold text-[var(--foreground)]">
          Inquiry Submitted
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
          Your inquiry has been accepted by our submission
          service. Thank you for your interest in Tapbayan.
        </p>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrorMessage("");
          }}
          className="mt-8 min-h-12 rounded-xl border border-[var(--border-strong)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--background-soft)]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      className="relative rounded-card card-shadow border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9"
    >
      {/* Honeypot field: invisible to normal visitors */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="inquiry-website">
          Leave this field empty
        </label>

        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
          Business Inquiry
        </p>

        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl">
          Tell us about your business.
        </h2>

        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          Fill out the details below to discuss a custom
          Tapbayan NFC solution.
        </p>
      </div>

      {(product || solution) && (
        <div className="mb-7 rounded-xl border border-[var(--border-strong)] bg-[var(--background-soft)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
            Inquiry Reference
          </p>

          <p className="mt-2 break-words text-sm text-[var(--foreground)]">
            {[product, solution].filter(Boolean).join(" / ")}
          </p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            Full Name *
          </label>

          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            disabled={isSubmitting}
            value={form.name}
            onChange={(event) =>
              updateField("name", event.target.value)
            }
            className={inputClass}
            placeholder="Your full name"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            Email Address *
          </label>

          <input
            id="inquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            disabled={isSubmitting}
            value={form.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            className={inputClass}
            placeholder="you@business.com"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            Phone Number
          </label>

          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            disabled={isSubmitting}
            value={form.phone}
            onChange={(event) =>
              updateField("phone", event.target.value)
            }
            className={inputClass}
            placeholder="+63 9XX XXX XXXX"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-business"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            Business Name *
          </label>

          <input
            id="inquiry-business"
            name="businessName"
            type="text"
            required
            maxLength={120}
            disabled={isSubmitting}
            value={form.businessName}
            onChange={(event) =>
              updateField("businessName", event.target.value)
            }
            className={inputClass}
            placeholder="Your business name"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-type"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            Business Type *
          </label>

          <select
            id="inquiry-type"
            name="businessType"
            required
            disabled={isSubmitting}
            value={form.businessType}
            onChange={(event) =>
              updateField("businessType", event.target.value)
            }
            className={inputClass}
          >
            <option value="">
              Select your business type
            </option>

            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-message"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            How Can We Help? *
          </label>

          <textarea
            id="inquiry-message"
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={6}
            disabled={isSubmitting}
            value={form.message}
            onChange={(event) =>
              updateField("message", event.target.value)
            }
            className={`${inputClass} resize-y`}
            placeholder="Tell us about your business, preferred NFC destination, and customization requirements."
          />
        </div>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
        >
          <p className="text-sm font-medium text-red-400">
            Submission Failed
          </p>

          <p className="mt-2 text-sm leading-6 text-red-400">
            {errorMessage}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[var(--gold)] px-7 py-4 text-sm font-bold text-[#071a15] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting
          ? "Submitting..."
          : "Submit Business Inquiry"}

        {!isSubmitting && (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        )}
      </button>

      <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
        Your information will be used to respond to your
        business inquiry. Please do not include passwords
        or sensitive payment details.
      </p>
    </form>
  );
}
