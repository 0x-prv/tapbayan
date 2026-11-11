
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/shared/brand-logo";
import { mainNavigation, primaryCTA } from "@/data/navigation";

import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();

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
          items-center justify-between gap-4
        "
      >
        <BrandLogo />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {mainNavigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`
                  relative rounded-lg px-3.5 py-2.5
                  text-[13px] font-semibold
                  transition-colors duration-200
                  ${
                    isActive
                      ? "text-[var(--gold)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }
                `}
              >
                {item.label}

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

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />

          <Link
            href={primaryCTA.href}
            className="
              inline-flex min-h-11 items-center
              justify-center rounded-xl
              bg-[var(--gold)] px-5
              text-[13px] font-bold
              text-[#071a15]
              transition-all duration-200
              hover:bg-[var(--gold-light)]
              hover:shadow-[0_8px_24px_rgba(201,168,106,0.18)]
            "
          >
            {primaryCTA.label}
          </Link>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
