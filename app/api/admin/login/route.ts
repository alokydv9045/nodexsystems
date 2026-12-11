import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_COOKIE_NAME, signAdminToken } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(4),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Valid email and password are required.", data: null, meta: null },
        { status: 400 }
      );
    }

    const expectedEmail =
      process.env.ADMIN_EMAIL ||
      (process.env.NODE_ENV !== "production" ? "systemsnodex@gmail.com" : "");
    const expectedPassword =
      process.env.ADMIN_PASSWORD ||
      (process.env.NODE_ENV !== "production" ? "NodeX@2026!" : "");

    if (!expectedEmail || !expectedPassword) {
      return NextResponse.json(
        { success: false, message: "Admin credentials are not configured.", data: null, meta: null },
        { status: 500 }
      );
    }

    if (
      parsed.data.email.toLowerCase() !== expectedEmail.toLowerCase() ||
      parsed.data.password !== expectedPassword
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password.", data: null, meta: null },
        { status: 401 }
      );
    }

    const token = await signAdminToken(expectedEmail);
    const res = NextResponse.json({
      success: true,
      message: "Signed in successfully.",
      data: { email: expectedEmail, role: "admin" },
      meta: null,
    });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch {
    return NextResponse.json(
      { success: false, message: "Authentication failed.", data: null, meta: null },
      { status: 500 }
    );
  }
}
