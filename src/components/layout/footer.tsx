
"use client";

import Link from "next/link";

import { BrandLogo } from "@/components/shared/brand-logo";
import {
  externalNavigation,
  footerNavigation,
} from "@/data/navigation";
import { TAPBAYAN_SUPPORT_EMAIL } from "@/data/external-links";
import { useLanguage } from "./language-provider";

const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61573510591382";

const solutions = [
  "Hotels & Staycations",
  "Cafés & Restaurants",
  "Salons & Spas",
  "Retail Businesses",
];

function FacebookIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.62.77-1.62 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background-soft)]">
      <div className="container-custom">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <BrandLogo showTagline />

            <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--muted)]">
              {t("Helping modern businesses build stronger customer connections through premium NFC technology. One tap creates a smarter experience.", "Tinutulungan ang mga modernong negosyo na bumuo ng mas matibay na koneksyon sa customer gamit ang premium NFC technology. Isang tap para sa mas matalinong karanasan.")}
            </p>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="
                  inline-flex min-h-11 items-center
                  justify-center gap-2 rounded-xl
                  bg-[var(--gold)] px-6
                  text-sm font-bold text-[#071a15]
                  transition-opacity duration-200
                  hover:opacity-90
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[var(--gold)]
                "
              >
                {t("Get a Free Quote", "Humingi ng Libreng Quote")}
                <ArrowIcon />
              </Link>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tapbayan on Facebook (opens in a new tab)"
                className="
                  inline-flex min-h-11 items-center
                  justify-center gap-3 rounded-xl
                  border border-[var(--border-strong)]
                  px-5 text-sm font-semibold
                  text-[var(--foreground)]
                  transition-colors duration-200
                  hover:border-[var(--gold)]
                  hover:text-[var(--gold)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[var(--gold)]
                "
              >
                <FacebookIcon />
                Facebook
              </a>
            </div>

            <a
              href={`mailto:${TAPBAYAN_SUPPORT_EMAIL}`}
              className="
                mt-6 inline-flex flex-col rounded-lg
                px-1 py-1 text-sm text-[var(--muted)]
                transition-colors duration-200
                hover:text-[var(--gold)]
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[var(--gold)]
              "
            >
              <span className="text-xs font-bold uppercase tracking-[0.14em]">
                {t("Email Us", "I-email Kami")}
              </span>
              <span className="mt-1">{TAPBAYAN_SUPPORT_EMAIL}</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--foreground)]">
              {t("Explore", "Tuklasin")}
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-6"
            >
              <ul className="space-y-4">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="
                        text-sm text-[var(--muted)]
                        transition-colors duration-200
                        hover:text-[var(--gold)]
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[var(--gold)]
                      "
                    >
                      {t(item.label, item.label === "How It Works" ? "Paano Gumagana" : item.label === "Products" ? "Mga Produkto" : item.label === "Solutions" ? "Mga Solusyon" : item.label === "About" ? "Tungkol sa Amin" : item.label === "Contact" ? "Kontakin Kami" : "Home")}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <h2 className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-[var(--foreground)]">
              Tapbayan Apps
            </h2>

            <nav
              aria-label="Tapbayan apps"
              className="mt-6"
            >
              <ul className="space-y-4">
                {externalNavigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-sm text-[var(--muted)]
                        transition-colors duration-200
                        hover:text-[var(--gold)]
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[var(--gold)]
                      "
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Solutions */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--foreground)]">
              {t("Solutions", "Mga Solusyon")}
            </h2>

            <ul className="mt-6 space-y-4">
              {solutions.map((solution) => (
                <li key={solution}>
                  <Link
                    href="/solutions"
                    className="
                      text-sm text-[var(--muted)]
                      transition-colors duration-200
                      hover:text-[var(--gold)]
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[var(--gold)]
                    "
                  >
                  {t(solution, solution.replace("Cafés", "Mga Café").replace("Hotels", "Mga Hotel").replace("Salons", "Mga Salon").replace("Retail Businesses", "Mga Retail na Negosyo"))}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="
            flex flex-col gap-4 border-t
            border-[var(--border)] py-6
            text-center md:flex-row
            md:items-center md:justify-between
            md:text-left
          "
        >
          <p className="text-xs text-[var(--muted)]">
  © 2026 Tapbayan. {t("All rights reserved.", "Nakalaan ang lahat ng karapatan.")}
</p>

          <p className="text-xs text-[var(--muted)]">
            {t("Designed for smarter business connections.", "Dinisenyo para sa mas matalinong koneksyon sa negosyo.")}
          </p>
        </div>
      </div>
    </footer>
  );
}
