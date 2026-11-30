/**
 * TAPBAYAN - Order Validation
 *
 * Shared validation rules for Tapbayan orders.
 * Safe to import in client and server components.
 *
 * Never trust client-side validation alone.
 */

export const INQUIRY_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  address: 300,
  notes: 1000,
  product: 80,
  solution: 120,
  website: 500,
  minimumAddress: 10,
  minimumQuantity: 1,
  maximumQuantity: 20,
} as const;

export const ALLOWED_ORDER_PRODUCTS = {
  "nfc-digital-calling-card": "Tapbayan Cards",
  "nfc-pet-tag": "Tapbayan Pets",
} as const;

export type InquiryData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  quantity: number;
  notes: string;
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
const PHONE_PATTERN = /^\+?[0-9][0-9 -]*$/;

function readStringField(
  data: Record<string, unknown>,
  key: string,
  maxLength: number,
): string | null {
  const value = data[key];

  if (
    typeof value !== "string" ||
    value.length > maxLength
  ) {
    return null;
  }

  return value.trim();
}

function readOptionalStringField(
  data: Record<string, unknown>,
  key: string,
  maxLength: number,
): string | null {
  if (!(key in data)) return "";
  return readStringField(data, key, maxLength);
}

export function isValidEmail(value: string): boolean {
  return (
    value.length <= INQUIRY_LIMITS.email &&
    EMAIL_PATTERN.test(value)
  );
}

export function isValidPhone(value: string): boolean {
  return PHONE_PATTERN.test(value);
}

export function isAllowedOrderProduct(
  value: string,
): boolean {
  return value in ALLOWED_ORDER_PRODUCTS;
}

/**
 * Validates and normalizes an order payload.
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
      error: "Invalid order data.",
    };
  }

  const data = payload as Record<string, unknown>;
  const name = readStringField(data, "name", INQUIRY_LIMITS.name);
  const email = readOptionalStringField(data, "email", INQUIRY_LIMITS.email);
  const phone = readStringField(data, "phone", INQUIRY_LIMITS.phone);
  const address = readStringField(data, "address", INQUIRY_LIMITS.address);
  const notes = readOptionalStringField(data, "notes", INQUIRY_LIMITS.notes);
  const product = readStringField(data, "product", INQUIRY_LIMITS.product);
  const solution = readOptionalStringField(data, "solution", INQUIRY_LIMITS.solution);
  const quantity = data.quantity;

  if (
    name === null ||
    email === null ||
    phone === null ||
    address === null ||
    notes === null ||
    product === null ||
    solution === null ||
    typeof quantity !== "number"
  ) {
    return {
      success: false,
      error: "Please check your order details and try again.",
    };
  }

  const inquiry: InquiryData = {
    name,
    email,
    phone,
    address,
    quantity,
    notes,
    product,
    solution,
  };

  if (
    !inquiry.name ||
    (inquiry.email && !isValidEmail(inquiry.email)) ||
    !inquiry.phone ||
    !isValidPhone(inquiry.phone) ||
    !inquiry.address ||
    inquiry.address.length < INQUIRY_LIMITS.minimumAddress ||
    !Number.isInteger(inquiry.quantity) ||
    inquiry.quantity < INQUIRY_LIMITS.minimumQuantity ||
    inquiry.quantity > INQUIRY_LIMITS.maximumQuantity ||
    !isAllowedOrderProduct(inquiry.product)
  ) {
    return {
      success: false,
      error: "Please check your order details and try again.",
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
  const website = readStringField(
    payload,
    "website",
    INQUIRY_LIMITS.website,
  );

  if (website === null) {
    return "invalid";
  }

  if (website !== "") {
    return "bot";
  }

  return "valid";
}
