
import Image from "next/image";
import Link from "next/link";

import type { BusinessSolution } from "@/data/solutions";

type SolutionCardProps = {
  solution: BusinessSolution;
  index?: number;
};

function SolutionIcon({ id }: { id: string }) {
  const commonProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (id) {
    case "hotels-staycations":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          aria-hidden="true"
          {...commonProps}
        >
          <path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16" />
          <path d="M2 21h20M9 21v-5h6v5M8 7h2m4 0h2M8 11h2m4 0h2" />
        </svg>
      );

    case "cafes-restaurants":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          aria-hidden="true"
          {...commonProps}
        >
          <path d="M5 3v8m4-8v8M5 7h4M7 11v10" />
          <path d="M18 21V3c-4 2-5 7-5 11h5" />
        </svg>
      );

    case "salons-spas":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          aria-hidden="true"
          {...commonProps}
        >
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="m8.1 8.1 12 12M8.1 15.9l12-12" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          aria-hidden="true"
          {...commonProps}
        >
          <path d="M3 9h18l-2-6H5L3 9Z" />
          <path d="M5 9v12h14V9M9 21v-7h6v7" />
          <path d="M3 9c0 2 3 3 4.5 1 1.5 2 3.5 2 4.5 0 1 2 3 2 4.5 0C18 12 21 11 21 9" />
        </svg>
      );
  }
}

export function SolutionCard({
  solution,
  index = 0,
}: SolutionCardProps) {
  return (
    <article className="hover-lift group flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface)]">
      {/* Industry image */}
      <div className="relative aspect-[3/2] overflow-hidden bg-[#0b291f] sm:aspect-[16/10]">
        {solution.image ? (
          <Image
            src={solution.image}
            alt={`${solution.name} NFC display concept`}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(145deg,#174636,#071a15)]">
            <span className="text-2xl font-semibold text-[#e2c994]">
              Tapbayan
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a15]/65 via-transparent to-transparent"
        />

        <span className="absolute right-5 top-5 rounded-full border border-[#c9a86a]/30 bg-[#071a15]/85 px-3 py-1.5 text-xs font-semibold tracking-widest text-[#e2c994]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="absolute bottom-5 left-5 right-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e2c994]">
            {solution.category}
          </p>

          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
            {solution.name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background-soft)] text-[var(--gold)]">
          <SolutionIcon id={solution.id} />
        </div>

        <h4 className="text-lg font-semibold leading-snug tracking-[-0.025em] text-[var(--foreground)]">
          {solution.headline}
        </h4>

        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          {solution.description}
        </p>

        <div className="mt-7 border-t border-[var(--border)] pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
            Key Benefits
          </p>

          <ul className="mt-4 space-y-3">
            {solution.benefits.slice(0, 3).map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 text-sm leading-6 text-[var(--muted)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--gold)]"
                >
                  <path
                    d="m5 12 4 4L19 6"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-8">
          <Link
            href={`/contact?solution=${encodeURIComponent(
              solution.id,
            )}`}
            aria-label={`Inquire about Tapbayan for ${solution.name}`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[var(--border-strong)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--background-soft)]"
          >
            Inquire About This Solution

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
        </div>
      </div>
    </article>
  );
}
