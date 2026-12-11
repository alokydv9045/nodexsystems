import { NextRequest, NextResponse } from "next/server";
import { verifyAdminFromRequest } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { siteConfig } from "@/data/siteConfig";

export async function GET(req: NextRequest) {
  const admin = await verifyAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }

  const db = await connectToDatabase();
  const smtpConfigured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );

  return NextResponse.json({
    success: true,
    message: "System overview loaded.",
    data: {
      adminEmail: admin.email,
      siteUrl: siteConfig.url,
      domain: siteConfig.domain,
      storageMode: db ? "mongodb" : "local-json",
      smtpConfigured,
      nodeEnv: process.env.NODE_ENV || "development",
    },
    meta: null,
  });
}
