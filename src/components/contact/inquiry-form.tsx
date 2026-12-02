"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";

import { useLanguage } from "@/components/layout/language-provider";
import { products } from "@/data/products";

type InquiryFormData = {
  product: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  quantity: string;
  notes: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const initialData: InquiryFormData = {
  product: "",
  name: "",
  phone: "",
  email: "",
  address: "",
  quantity: "1",
  notes: "",
};

const orderProducts = products.filter(
  (product) =>
    product.status === "live" &&
    Boolean(product.externalUrl),
);

const inputClass =
  "w-full min-h-12 rounded-control border border-[var(--border-strong)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--border-strong)]/20 disabled:opacity-60";

function createInitialData(product: string): InquiryFormData {
  return {
    ...initialData,
    product,
  };
}

export function InquiryForm() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();

  const requestedProduct = searchParams.get("product") ?? "";
  const selectedProduct = orderProducts.some(
    (product) => product.id === requestedProduct,
  )
    ? requestedProduct
    : "";
  const solution = searchParams.get("solution") ?? "";

  const [form, setForm] = useState<InquiryFormData>(() =>
    createInitialData(selectedProduct),
  );
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isSubmitting = status === "submitting";
  const localizedErrorMessage = t(errorMessage, {
    "Unable to submit your order. Please try again.": "Hindi maipadala ang iyong order. Pakisubukan muli.",
    "Please check your order details and try again.": "Pakisuri ang mga detalye ng iyong order at subukan muli.",
    "Invalid order data.": "Hindi valid ang datos ng order.",
    "Unable to send your order. Please try again later.": "Hindi maipadala ang iyong order. Pakisubukan muli mamaya.",
    "Too many orders. Please try again later.": "Masyadong maraming order. Pakisubukan muli mamaya.",
    "Something went wrong. Please try again later.": "May nangyaring mali. Pakisubukan muli mamaya.",
  }[errorMessage] ?? errorMessage);

  function updateField(
    field: keyof InquiryFormData,
    value: string,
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
    event: FormEvent<HTMLFormElement>,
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
          quantity: Number(form.quantity),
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
            "Unable to submit your order. Please try again.",
        );
      }

      setForm(createInitialData(selectedProduct));
      setWebsite("");
      setStatus("success");
    } catch (error) {
      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later.",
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
          {t("Order Received", "Natanggap ang Order")}
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
          {t("Your order has been received. We will contact you soon.", "Natanggap na ang iyong order. Makikipag-ugnayan kami sa iyo sa lalong madaling panahon.")}
        </p>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrorMessage("");
          }}
          className="mt-8 min-h-12 rounded-xl border border-[var(--border-strong)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--background-soft)]"
        >
          {t("Place Another Order", "Magpadala ng Isa Pang Order")}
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
          {t("Leave this field empty", "Iwanang walang laman ang field na ito")}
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
          {t("Tapbayan Order", "Order sa Tapbayan")}
        </p>

        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl">
          {t("Place your Tapbayan order.", "Ipadala ang iyong order sa Tapbayan.")}
        </h2>

        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          {t("Choose a product and enter your delivery details. We will contact you soon to confirm your order.", "Pumili ng produkto at ilagay ang iyong delivery details. Makikipag-ugnayan kami sa iyo para kumpirmahin ang iyong order.")}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-product"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Product *", "Produkto *")}
          </label>

          <select
            id="inquiry-product"
            name="product"
            required
            disabled={isSubmitting}
            value={form.product}
            onChange={(event) =>
              updateField("product", event.target.value)
            }
            className={inputClass}
          >
            <option value="">
              {t("Select a product", "Piliin ang produkto")}
            </option>

            {orderProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-name"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Full Name *", "Buong Pangalan *")}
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
            placeholder={t("Your full name", "Iyong buong pangalan")}
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Phone Number *", "Numero ng Telepono *")}
          </label>

          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            required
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
            htmlFor="inquiry-email"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Email Address (Optional)", "Email Address (Opsyonal)")}
          </label>

          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            disabled={isSubmitting}
            value={form.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-quantity"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Quantity *", "Dami *")}
          </label>

          <input
            id="inquiry-quantity"
            name="quantity"
            type="number"
            required
            min={1}
            max={20}
            step={1}
            inputMode="numeric"
            disabled={isSubmitting}
            value={form.quantity}
            onChange={(event) =>
              updateField("quantity", event.target.value)
            }
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-address"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Complete Address *", "Kumpletong Address *")}
          </label>

          <textarea
            id="inquiry-address"
            name="address"
            required
            minLength={10}
            maxLength={300}
            rows={4}
            autoComplete="street-address"
            disabled={isSubmitting}
            value={form.address}
            onChange={(event) =>
              updateField("address", event.target.value)
            }
            className={`${inputClass} resize-y`}
            placeholder={t("Enter your complete delivery address", "Ilagay ang iyong kumpletong delivery address")}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-notes"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            {t("Notes (Optional)", "Mga Tala (Opsyonal)")}
          </label>

          <textarea
            id="inquiry-notes"
            name="notes"
            maxLength={1000}
            rows={5}
            disabled={isSubmitting}
            value={form.notes}
            onChange={(event) =>
              updateField("notes", event.target.value)
            }
            className={`${inputClass} resize-y`}
            placeholder={t("Add any delivery notes", "Magdagdag ng delivery notes")}
          />
        </div>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-[var(--error)]/30 bg-[var(--error-surface)] p-4"
        >
          <p className="text-sm font-medium text-[var(--error)]">
            {t("Order Submission Failed", "Hindi Naipadala ang Order")}
          </p>

          <p className="mt-2 text-sm leading-6 text-[var(--error)]">
            {localizedErrorMessage}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-7 py-4 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting
          ? t("Sending Order...", "Ipinapadala ang Order...")
          : t("Place Order", "Ipadala ang Order")}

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
        {t("Your address and phone number will be used only to process and deliver your order. Please do not include passwords or payment details.", "Gagamitin lamang ang iyong address at numero ng telepono para maproseso at maihatid ang iyong order. Huwag magsama ng password o detalye ng bayad.")}
      </p>
    </form>
  );
}
