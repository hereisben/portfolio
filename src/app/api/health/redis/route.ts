import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store",
};

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;

  if (
    !secret ||
    req.headers.get("authorization") !== `Bearer ${secret}`
  ) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers },
    );
  }

  try {
    const redis = Redis.fromEnv();
    const result = await redis.ping();

    if (result !== "PONG") {
      throw new Error("Unexpected Redis response");
    }

    console.info("REDIS HEALTH CHECK: PASS");

    return NextResponse.json(
      {
        ok: true,
        service: "redis",
        status: "healthy",
      },
      { status: 200, headers },
    );
  } catch {
    console.error("REDIS HEALTH CHECK: FAIL");

    return NextResponse.json(
      {
        ok: false,
        service: "redis",
        status: "unavailable",
      },
      { status: 503, headers },
    );
  }
}
