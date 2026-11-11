
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHash } from "node:crypto";

type InquiryData = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  message: string;
  product: string;
  solution: string;
};

const allowedBusinessTypes = [
  "Hotel / Staycation",
  "Café / Restaurant",
  "Salon / Spa",
  "Retail / Local Shop",
  "Other",
];

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const redis =
  redisUrl && redisToken
    ? new Redis({
        url: redisUrl,
        token: redisToken,
      })
    : null;

const ratelimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, "1 h"),
      prefix: "tapbayan:inquiries",
      analytics: false,
    })
  : null;

function jsonError(message: string, status: number) {
  return NextResponse.json(
    { success: false, error: message },
    { status }
  );
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character] ?? character;
  });
}

function readField(
  data: Record<string, unknown>,
  key: string,
  maxLength: number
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

function getRateLimitIdentity(request: Request): string {
  // On Vercel, this header is supplied by the platform.
  // Do not use arbitrary client-supplied forwarding headers.
  const ip = request.headers.get("x-real-ip")?.trim();

  if (ip && ip.length <= 64) {
    return `ip:${createHash("sha256")
      .update(ip)
      .digest("hex")}`;
  }

  // Conservative fallback: shared bucket rather than
  // allowing unlimited requests with an unknown IP.
  return "ip:unknown";
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.INQUIRY_TO_EMAIL;
    const fromEmail = process.env.INQUIRY_FROM_EMAIL;

    if (!apiKey || !toEmail || !fromEmail) {
      console.error("Resend configuration is missing.");
      return jsonError(
        "Inquiry service is temporarily unavailable.",
        503
      );
    }

    if (!ratelimit) {
      console.error("Upstash configuration is missing.");
      return jsonError(
        "Inquiry service is temporarily unavailable.",
        503
      );
    }

    // Rate limit before processing or sending emails.
    try {
      const identity = getRateLimitIdentity(request);
      const result = await ratelimit.limit(identity);

      if (!result.success) {
        const retrySeconds = Math.max(
          1,
          Math.ceil((result.reset - Date.now()) / 1000)
        );

        return NextResponse.json(
          {
            success: false,
            error:
              "Too many inquiries. Please try again later.",
          },
          {
            status: 429,
            headers: {
              "Retry-After": String(retrySeconds),
            },
          }
        );
      }
    } catch (error) {
      // Fail closed when Redis cannot be reached.
      console.error("Inquiry rate limiter unavailable:", error);

      return jsonError(
        "Inquiry service is temporarily unavailable.",
        503
      );
    }

    const contentType =
      request.headers.get("content-type") ?? "";

    if (
      !contentType
        .toLowerCase()
        .includes("application/json")
    ) {
      return jsonError("Invalid content type.", 415);
    }

    const contentLength = Number(
      request.headers.get("content-length") ?? 0
    );

    if (
      !Number.isFinite(contentLength) ||
      contentLength > 12000
    ) {
      return jsonError("Request is too large.", 413);
    }

    const rawBody = await request.text();

    if (
      new TextEncoder().encode(rawBody).length > 12000
    ) {
      return jsonError("Request is too large.", 413);
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return jsonError("Invalid JSON request.", 400);
    }

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return jsonError("Invalid inquiry data.", 400);
    }

    const data = parsed as Record<string, unknown>;

    // Honeypot: normal visitors leave this field empty.
    const website = readField(data, "website", 500);

    if (website === null) {
      return jsonError("Invalid inquiry data.", 400);
    }

    if (website !== "") {
      // Quietly discard suspected bot submissions.
      return NextResponse.json({
        success: true,
        message: "Your inquiry has been submitted.",
      });
    }

    const inquiry: InquiryData = {
      name: readField(data, "name", 100) ?? "",
      email: readField(data, "email", 254) ?? "",
      phone: readField(data, "phone", 30) ?? "",
      businessName:
        readField(data, "businessName", 120) ?? "",
      businessType:
        readField(data, "businessType", 80) ?? "",
      message: readField(data, "message", 2000) ?? "",
      product: readField(data, "product", 120) ?? "",
      solution: readField(data, "solution", 120) ?? "",
    };

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !inquiry.name ||
      !emailPattern.test(inquiry.email) ||
      !inquiry.businessName ||
      !allowedBusinessTypes.includes(
        inquiry.businessType
      ) ||
      inquiry.message.length < 10
    ) {
      return jsonError(
        "Please check your inquiry details and try again.",
        400
      );
    }

    const safe = (value: string) =>
      escapeHtml(value || "Not provided");

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#17251f">
        <div style="background:#071a15;padding:28px;border-radius:12px 12px 0 0">
          <h1 style="color:#c9a86a;margin:0">TAPBAYAN</h1>
          <p style="color:#ffffff;margin:8px 0 0">
            New Business Inquiry
          </p>
        </div>

        <div style="padding:28px;border:1px solid #e5e7eb">
          <h2>Customer Details</h2>

          <p><strong>Name:</strong> ${safe(inquiry.name)}</p>
          <p><strong>Email:</strong> ${safe(inquiry.email)}</p>
          <p><strong>Phone:</strong> ${safe(inquiry.phone)}</p>
          <p><strong>Business:</strong> ${safe(inquiry.businessName)}</p>
          <p><strong>Business Type:</strong> ${safe(inquiry.businessType)}</p>
          <p><strong>Product:</strong> ${safe(inquiry.product)}</p>
          <p><strong>Solution:</strong> ${safe(inquiry.solution)}</p>

          <h2>Customer Message</h2>
          <p style="white-space:pre-wrap;line-height:1.7">
            ${safe(inquiry.message)}
          </p>
        </div>
      </div>
    `;

    const resend = new Resend(apiKey);

    const { data: result, error } =
      await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: inquiry.email,
        subject: `Tapbayan Inquiry - ${inquiry.businessName}`,
        html,
      });

    if (error || !result?.id) {
      console.error(
        "Resend inquiry delivery error:",
        error
      );

      return jsonError(
        "Unable to send your inquiry. Please try again later.",
        502
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted.",
    });
  } catch (error) {
    console.error("Inquiry API error:", error);

    return jsonError(
      "Something went wrong. Please try again later.",
      500
    );
  }
}
