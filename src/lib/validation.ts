
/**
 * TAPBAYAN — Inquiry Validation
 *
 * Shared validation rules for business inquiries.
 * Safe to import in client and server components.
 *
 * Never trust client-side validation alone.
 */

export const INQUIRY_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  businessName: 120,
  businessType: 80,
  message: 2000,
  product: 120,
  solution: 120,
  website: 500,
  minimumMessage: 10,
} as const;

export const ALLOWED_BUSINESS_TYPES = [
  "Hotel / Staycation",
  "Café / Restaurant",
  "Salon / Spa",
  "Retail / Local Shop",
  "Other",
] as const;

export type InquiryData = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  message: string;
  product: string;
  solution: string;
};

export type InquiryValidationResult =
  | {
      success: true;
      data: InquiryData;
    }
  | {
      success: false;
      error: string;
    };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readField(
  data: Record<string, unknown>,
  key: keyof typeof INQUIRY_LIMITS,
): string | null {
  const value = data[key];

  if (
    typeof value !== "string" ||
    value.length > INQUIRY_LIMITS[key]
  ) {
    return null;
  }

  return value.trim();
}

export function isValidEmail(value: string): boolean {
  return (
    value.length <= INQUIRY_LIMITS.email &&
    EMAIL_PATTERN.test(value)
  );
}

export function isAllowedBusinessType(
  value: string,
): boolean {
  return ALLOWED_BUSINESS_TYPES.some(
    (businessType) => businessType === value,
  );
}

/**
 * Validates and normalizes an inquiry payload.
 *
 * Returns a typed result instead of throwing.
 */
export function validateInquiry(
  payload: unknown,
): InquiryValidationResult {
  if (
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload)
  ) {
    return {
      success: false,
      error: "Invalid inquiry data.",
    };
  }

  const data = payload as Record<string, unknown>;

  const fields = {
    name: readField(data, "name"),
    email: readField(data, "email"),
    phone: readField(data, "phone"),
    businessName: readField(data, "businessName"),
    businessType: readField(data, "businessType"),
    message: readField(data, "message"),
    product: readField(data, "product"),
    solution: readField(data, "solution"),
  };

  // Reject fields that exceed their maximum lengths
  // or contain values of an unexpected type.
  if (Object.values(fields).some((value) => value === null)) {
    return {
      success: false,
      error: "Please check your inquiry details and try again.",
    };
  }

  const inquiry: InquiryData = {
    name: fields.name ?? "",
    email: fields.email ?? "",
    phone: fields.phone ?? "",
    businessName: fields.businessName ?? "",
    businessType: fields.businessType ?? "",
    message: fields.message ?? "",
    product: fields.product ?? "",
    solution: fields.solution ?? "",
  };

  if (
    !inquiry.name ||
    !isValidEmail(inquiry.email) ||
    !inquiry.businessName ||
    !isAllowedBusinessType(inquiry.businessType) ||
    inquiry.message.length < INQUIRY_LIMITS.minimumMessage
  ) {
    return {
      success: false,
      error: "Please check your inquiry details and try again.",
    };
  }

  return {
    success: true,
    data: inquiry,
  };
}

/**
 * Validates the hidden anti-spam honeypot.
 *
 * An empty value is expected from legitimate users.
 */
export function validateHoneypot(
  payload: Record<string, unknown>,
): "valid" | "bot" | "invalid" {
  const website = readField(payload, "website");

  if (website === null) {
    return "invalid";
  }

  if (website !== "") {
    return "bot";
  }

  return "valid";
}
