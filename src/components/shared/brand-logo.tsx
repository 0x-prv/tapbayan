"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/layout/theme-provider";
import { useLanguage } from "@/components/layout/language-provider";

type BrandLogoProps = {
  showTagline?: boolean;
  className?: string;
};

export function BrandLogo({
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const logoSrc =
    theme === "light"
      ? "/images/brand/tapbayan-logo-light.png"
      : "/images/brand/tapbayan-logo-horizontal.png";

  return (
    <Link
      href="/"
      aria-label="Tapbayan home"
      className={`inline-flex min-w-0 max-w-full items-center ${className}`}
    >
      <Image
        src={logoSrc}
        alt={t("Tapbayan — Smart NFC Solutions", "Tapbayan — Matalinong NFC Solutions")}
        width={2048}
        height={768}
        priority={!showTagline}
        sizes="(max-width: 640px) 150px, 190px"
        className="block h-auto w-[150px] max-w-full object-contain max-[374px]:w-[120px] sm:w-[190px]"
      />

      {showTagline && (
        <span className="sr-only">
          {t("Smart NFC Solutions", "Matalinong NFC Solutions")}
        </span>
      )}
    </Link>
  );
}
