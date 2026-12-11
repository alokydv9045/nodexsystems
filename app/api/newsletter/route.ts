import { NextRequest, NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validators";
import { checkRateLimit, getSubscribers, saveSubscriber } from "@/lib/store";
import { verifyAdminFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const admin = await verifyAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  try {
    const list = await getSubscribers();
    return NextResponse.json({
      success: true,
      message: "Subscribers fetched successfully",
      data: list,
      meta: { total: list.length },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to fetch subscribers", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "127.0.0.1";
    if (!checkRateLimit(ip, 5, 60_000)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please try again shortly.", data: null, meta: null },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid email address.",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const { subscriber, alreadySubscribed } = await saveSubscriber(parsed.data.email);
    return NextResponse.json(
      {
        success: true,
        message: alreadySubscribed
          ? "You are already subscribed to NodeX Insights."
          : "Subscribed! Welcome to NodeX Engineering Insights.",
        data: { id: subscriber.id },
        meta: null,
      },
      { status: alreadySubscribed ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to subscribe.", data: null, meta: null },
      { status: 500 }
    );
  }
}
