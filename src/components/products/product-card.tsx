import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/data/products";
import { LocalizedContent } from "@/components/layout/localized-content";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const t = (english: string, tagalog: string) => {
    void tagalog;
    return english;
  };
  const isComingSoon =
    product.status === "coming-soon" ||
    product.availability === "coming-soon";
  const tagalog = {
    "nfc-acrylic-display": {
      category: "Matalinong Tabletop Solutions",
      tagline: "Gawing oportunidad sa negosyo ang bawat tap.",
      description: "Isang premium at customizable na acrylic tabletop NFC display para ma-access ng mga customer ang iyong digital menus, reviews, booking pages, social media profiles, at iba pang business destination sa isang tap.",
    },
    "nfc-digital-calling-card": {
      category: "Matalinong Business Cards",
      tagline: "Ang iyong professional profile, naibabahagi sa isang tap.",
      description: "Isang customizable na NFC business card concept na nagbubukas ng iyong personalized digital landing page sa compatible na smartphone.",
    },
  }[product.id];
  const isExternal = Boolean(product.externalUrl);
  const actionLabel = isExternal
    ? t(
        `Visit ${product.name}`,
        product.name === "Tapbayan Cards"
          ? "Bisitahin ang Tapbayan Cards"
          : "Bisitahin ang Tapbayan Pets",
      )
    : isComingSoon
      ? t("Coming Soon", "Malapit na")
      : t("Request a Quote", "Humingi ng Quote");

  return (
    <LocalizedContent>
      <article className="hover-lift group flex h-full flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} concept mockup`}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(145deg,var(--surface-hover),var(--background))] p-8 text-center">
            <span className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Tapbayan
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)]/30 via-transparent to-transparent"
        />

        <span className="absolute left-5 top-5 rounded-full border border-[var(--accent)]/30 bg-[var(--background)]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
          {isComingSoon
            ? t("Coming Soon", "Malapit na")
            : isExternal
              ? t("Live", "Live")
              : t("Custom Inquiry", "Custom na Inquiry")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
          {t(product.category, tagalog?.category ?? product.category)}
        </p>

        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
          {product.name}
        </h3>

        <p className="mt-3 text-sm font-medium text-[var(--foreground)]">
          {t(product.tagline, tagalog?.tagline ?? product.tagline)}
        </p>

        <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--muted)]">
          {t(product.description, tagalog?.description ?? product.description)}
        </p>

        <ul className="mt-7 space-y-3 border-t border-[var(--border)] pt-6">
          {product.features.slice(0, 3).map((feature) => (
            <li
              key={feature.title}
              className="flex items-start gap-3 text-sm text-[var(--muted)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
              >
                <path
                  d="m5 12 4 4L19 6"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span>{t(feature.title, feature.title)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          {isExternal ? (
            <a
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
            >
              {actionLabel}

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M5 19 19 5M7 5h12v12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : isComingSoon ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-text)] opacity-60"
            >
              {actionLabel}
            </button>
          ) : (
            <Link
              href={`/contact?product=${encodeURIComponent(product.id)}`}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
            >
              {actionLabel}

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          )}
        </div>
      </div>
      </article>
    </LocalizedContent>
  );
}
