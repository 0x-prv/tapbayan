
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  mainNavigation,
  primaryCTA,
} from "@/data/navigation";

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

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();
  const { language, t } = useLanguage();

  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;

      menuRef.current
        ?.querySelector<HTMLElement>("a, button")
        ?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }

    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const handleMenuKeyDown = (
    event: ReactKeyboardEvent<HTMLElement>
  ) => {
    if (event.key !== "Tab") return;

    const focusableElements = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      ) ?? []
    );

    if (!focusableElements.length) return;

    const first = focusableElements[0];
    const last =
      focusableElements[focusableElements.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === first
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="relative shrink-0 xl:hidden">
      <div className="flex items-center gap-2">
        <LanguageSwitcher compact />

        <ThemeToggle />

        <button
          ref={triggerRef}
          type="button"
          aria-label={
            isOpen
              ? t("Close menu", "Isara ang menu")
              : t("Open menu", "Buksan ang menu")
          }
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() =>
            setIsOpen((previous) => !previous)
          }
          className="
            relative z-50 flex h-11 w-11
            items-center justify-center rounded-control
            border border-[var(--border)]
            bg-[var(--surface)]
            text-[var(--foreground)]
            transition-colors
            hover:border-[var(--border-strong)]
          "
        >
          <span className="relative block h-5 w-5">
            <span
              className={`
                absolute left-0 top-1 h-[2px] w-5
                rounded-full bg-current
                transition-all duration-300
                ${
                  isOpen
                    ? "top-[9px] rotate-45"
                    : ""
                }
              `}
            />

            <span
              className={`
                absolute left-0 top-[9px] h-[2px] w-5
                rounded-full bg-current
                transition-all duration-300
                ${isOpen ? "opacity-0" : ""}
              `}
            />

            <span
              className={`
                absolute left-0 top-[17px] h-[2px] w-5
                rounded-full bg-current
                transition-all duration-300
                ${
                  isOpen
                    ? "top-[9px] -rotate-45"
                    : ""
                }
              `}
            />
          </span>
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--foreground)]/20"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <div
        ref={menuRef}
        id={menuId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`
          fixed left-0 right-0 top-[72px] z-40
          max-h-[calc(100dvh-72px)]
          overflow-y-auto
          border-b border-[var(--border)]
          bg-[var(--background)]
          shadow-[var(--shadow-card)]
          transition-all duration-300 ease-out
          ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }
        `}
      >
        <nav
          aria-label={t(
            "Mobile navigation",
            "Menu para sa mobile"
          )}
          onKeyDown={handleMenuKeyDown}
          className="container-custom py-6"
        >
          <div className="flex flex-col gap-1">
            {mainNavigation.map((item) => {
              const isActive =
                pathname === item.href;

              const label =
                language === "tl"
                  ? tagalogLabels[item.href] ??
                    item.label
                  : item.label;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={
                    isActive ? "page" : undefined
                  }
                  className={`
                    rounded-control px-4 py-3.5
                    text-base font-medium
                    transition-colors duration-200
                    ${
                      isActive
                        ? "bg-[var(--surface)] text-[var(--gold)]"
                        : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }
                  `}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <Link
            href={primaryCTA.href}
            onClick={closeMenu}
            className="
              mt-6 flex min-h-12 items-center
              justify-center rounded-control
              bg-[var(--action)] px-6
              text-sm font-bold text-[var(--action-text)]
              transition-opacity hover:opacity-90
            "
          >
            {t(primaryCTA.label, "Magsimula Na")}
          </Link>
        </nav>
      </div>
    </div>
  );
}
