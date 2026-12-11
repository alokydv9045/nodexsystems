import { NextRequest, NextResponse } from "next/server";
import { verifyAdminFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const admin = await verifyAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  return NextResponse.json({
    success: true,
    message: "Authenticated",
    data: { email: admin.email, role: admin.role },
    meta: null,
  });
}
