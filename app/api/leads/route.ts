import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/lib/validators";
import { checkRateLimit, getLeads, saveLead } from "@/lib/store";
import { verifyAdminFromRequest } from "@/lib/auth";
import { sendLeadNotifications } from "@/lib/mailer";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "127.0.0.1";
}

export async function GET(req: NextRequest) {
  const admin = await verifyAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  try {
    const leads = await getLeads();
    return NextResponse.json({
      success: true,
      message: "Leads fetched successfully",
      data: leads,
      meta: { total: leads.length },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to fetch leads", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip, 5, 60_000)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a minute before trying again.",
          data: null,
          meta: null,
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload.", data: null, meta: null },
        { status: 400 }
      );
    }

    // Silent honeypot check
    if (typeof body.website === "string" && body.website.length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Thank you! Your inquiry has been received.",
          data: { id: "filtered" },
          meta: null,
        },
        { status: 201 }
      );
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Validation failed.";
      return NextResponse.json(
        {
          success: false,
          message: firstError,
          data: { errors: parsed.error.flatten().fieldErrors },
          meta: null,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, company, service, budget, timeline, message, source } =
      parsed.data;

    const lead = await saveLead({
      name,
      email,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
      source,
    });

    // Fire-and-forget SMTP notification if configured
    void sendLeadNotifications({
      name,
      email,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
      source,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Our engineering team will reply within 24–48 hours.",
        data: { id: lead.id, createdAt: lead.createdAt },
        meta: null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected server error occurred.",
        data: null,
        meta: null,
      },
      { status: 500 }
    );
  }
}
