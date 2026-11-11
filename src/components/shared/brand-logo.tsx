"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/layout/theme-provider";

type BrandLogoProps = {
  showTagline?: boolean;
  className?: string;
};

export function BrandLogo({
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const { theme } = useTheme();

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
        alt="Tapbayan — Smart NFC Solutions"
        width={2048}
        height={768}
        priority={!showTagline}
        sizes="(max-width: 640px) 150px, 190px"
        className="block h-auto w-[150px] max-w-full object-contain sm:w-[190px]"
      />

      {showTagline && (
        <span className="sr-only">
          Smart NFC Solutions
        </span>
      )}
    </Link>
  );
}
