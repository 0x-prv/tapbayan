
import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  highlight?: string;
  align?: "left" | "center";
  level?: "h1" | "h2" | "h3";
  children?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  highlight,
  align = "center",
  level = "h2",
  children,
  className = "",
}: SectionHeadingProps) {
  const Heading = level;

  const isCentered = align === "center";

  return (
    <div
      className={[
        "w-full",
        isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && (
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
          {eyebrow}
        </p>
      )}

      <Heading className="text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-[var(--foreground)] sm:text-4xl lg:text-5xl">
        {title}

        {highlight && (
          <>
            <span className="block text-gradient-gold">
              {highlight}
            </span>
          </>
        )}
      </Heading>

      {description && (
        <p
          className={[
            "mt-6 text-sm leading-8 text-[var(--muted)] sm:text-base",
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl",
          ].join(" ")}
        >
          {description}
        </p>
      )}

      {children && (
        <div className="mt-8">
          {children}
        </div>
      )}
    </div>
  );
}
