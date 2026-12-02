
/**
 * TAPBAYAN — Shared Utility Functions
 *
 * Reusable helpers for styling, formatting,
 * and common application behavior.
 */

/**
 * Combines conditional CSS class names.
 *
 * Example:
 * cn("rounded-xl", isActive && "bg-[var(--action)]")
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats a date using Philippine locale.
 *
 * Example:
 * formatDate("2026-11-11")
 */
export function formatDate(
  value: string | number | Date,
): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Manila",
  }).format(date);
}

/**
 * Converts text into a URL-friendly slug.
 *
 * Example:
 * slugify("Smart NFC Display")
 * Result: "smart-nfc-display"
 */
export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Truncates text without exceeding the
 * specified character limit.
 */
export function truncate(
  value: string,
  maxLength = 120,
): string {
  if (maxLength <= 0) {
    return "";
  }

  if (value.length <= maxLength) {
    return value;
  }

  if (maxLength <= 3) {
    return ".".repeat(maxLength);
  }

  return `${value.slice(0, maxLength - 3).trimEnd()}...`;
}

/**
 * Returns the initials of a business name.
 *
 * Example:
 * getInitials("Tapbayan Smart Display")
 * Result: "TS"
 */
export function getInitials(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

/**
 * Safely checks whether a value is a
 * non-empty string.
 */
export function isNonEmptyString(
  value: unknown,
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0
  );
}
