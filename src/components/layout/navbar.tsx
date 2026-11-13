
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/shared/brand-logo";
import { mainNavigation, primaryCTA } from "@/data/navigation";

import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "./language-provider";

const tagalogLabels: Record<string, string> = {
  "/": "Home",
  "/products": "Mga Produkto",
  "/solutions": "Mga Solusyon",
  "/how-it-works": "Paano Gumagana",
  "/about": "Tungkol sa Amin",
  "/contact": "Kontakin Kami",
};

export function Navbar() {
  const pathname = usePathname();
  const { language, t } = useLanguage();

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-[var(--border)]
        bg-[var(--background)]/95
        backdrop-blur-xl
      "
    >
      <div
        className="
          container-custom flex h-[72px]
          items-center justify-between gap-3
        "
      >
        <BrandLogo />

        <nav
          aria-label={t(
            "Main navigation",
            "Pangunahing nabigasyon"
          )}
          className="hidden items-center gap-0.5 xl:flex"
        >
          {mainNavigation.map((item) => {
            const isActive = pathname === item.href;

            const label =
              language === "tl"
                ? tagalogLabels[item.href] ?? item.label
                : item.label;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActive ? "page" : undefined
                }
                className={`
                  relative whitespace-nowrap
                  rounded-lg px-2.5 py-2.5
                  text-[13px] font-semibold
                  transition-colors duration-200
                  ${
                    isActive
                      ? "text-[var(--gold)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }
                `}
              >
                {label}

                {isActive && (
                  <span
                    className="
                      absolute bottom-0 left-1/2
                      h-[2px] w-5 -translate-x-1/2
                      rounded-full bg-[var(--gold)]
                    "
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div
          className="
            hidden shrink-0 items-center
            gap-2 xl:flex
          "
        >
          <LanguageSwitcher />

          <ThemeToggle />

          <Link
            href={primaryCTA.href}
            className="
              inline-flex min-h-11 items-center
              justify-center whitespace-nowrap
              rounded-xl bg-[var(--gold)] px-4
              text-[13px] font-bold
              text-[#071a15]
              transition-all duration-200
              hover:bg-[var(--gold-light)]
              hover:shadow-[0_8px_24px_rgba(201,168,106,0.18)]
            "
          >
            {t(primaryCTA.label, "Magsimula Na")}
          </Link>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
