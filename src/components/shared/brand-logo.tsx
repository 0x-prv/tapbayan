"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

type BrandLogoProps = {
  showTagline?: boolean;
  className?: string;
};

export function BrandLogo({
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const { t } = useLanguage();

  return (
    <Link
      href="/"
      aria-label="Tapbayan home"
      className={`inline-flex min-w-0 max-w-full items-center ${className}`}
    >
      <Image
        src="/images/brand/tapbayan-logo-dark.png"
        alt={t(
          "Tapbayan — Smart NFC Solutions",
          "Tapbayan — Matalinong NFC Solutions"
        )}
        width={660}
        height={503}
        priority={!showTagline}
        sizes={showTagline ? "120px" : "64px"}
        className={`theme-logo theme-logo-dark ${
          showTagline ? "theme-logo-footer" : "theme-logo-header"
        }`}
      />

      <Image
        src="/images/brand/tapbayan-logo-light.png"
        alt=""
        aria-hidden="true"
        width={660}
        height={503}
        priority={!showTagline}
        sizes={showTagline ? "120px" : "64px"}
        className={`theme-logo theme-logo-light ${
          showTagline ? "theme-logo-footer" : "theme-logo-header"
        }`}
      />

      {showTagline && (
        <span className="sr-only">
          {t("Smart NFC Solutions", "Matalinong NFC Solutions")}
        </span>
      )}
    </Link>
  );
}
