import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { validateContactPayload } from "@/config/contact-validation";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const rateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, "10 m"),
  analytics: true,
});

function getIp(req: NextRequest) {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const body: unknown = await req.json().catch(() => null);
  const payload = validateContactPayload(body);

  if (!payload) {
    return NextResponse.json(
      { ok: false, error: "Invalid contact information" },
      { status: 400 },
    );
  }

  const { name, email, message, interest } = payload;

  try {
    const ip = getIp(req);

    const { success, remaining, reset } = await rateLimit.limit(
      `portfolio:contact:${ip}`,
    );

    if (!success) {
      const now = Date.now();
      const retryAfterSec = Math.max(1, Math.ceil((reset - now) / 1000));
      return NextResponse.json(
        {
          ok: false,
          error: "Too many requests. Please try again later.",
          reset,
          retryAfterSec,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSec),
            "X-RateLimit-Remaining": String(remaining),
            "X-RateLimit-Reset": String(reset),
          },
        },
      );
    }
  } catch {
    console.error("CONTACT RATE LIMIT UNAVAILABLE");

    return NextResponse.json(
      {
        ok: false,
        error: "Contact service temporarily unavailable. Please try again later.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const to = process.env.CONTACT_TO_EMAIL;
    if (!to) {
      return NextResponse.json(
        { ok: false, error: "Contact service unavailable" },
        { status: 500 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Ben Nguyen <hi@hereisben.dev>",
      to: to,
      subject: `[Portfolio] ${interest ?? "Message"} - ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`,
    });

    if (error) {
      console.error("CONTACT EMAIL DELIVERY FAILED");
      return NextResponse.json(
        { ok: false, error: "Unable to send message. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch {
    console.error("CONTACT API ERROR");
    return NextResponse.json(
      { ok: false, error: "Unable to send message. Please try again later." },
      { status: 500 },
    );
  }
}
