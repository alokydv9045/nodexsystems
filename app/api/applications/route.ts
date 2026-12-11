import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { applicationSchema } from "@/lib/validators";
import { checkRateLimit, getApplications, saveApplication } from "@/lib/store";
import { verifyAdminFromRequest } from "@/lib/auth";

const MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET(req: NextRequest) {
  const admin = await verifyAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  try {
    const apps = await getApplications();
    return NextResponse.json({
      success: true,
      message: "Applications fetched successfully",
      data: apps,
      meta: { total: apps.length },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to fetch applications", data: null, meta: null },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "127.0.0.1";
    if (!checkRateLimit(ip, 5, 60_000)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please wait a minute.", data: null, meta: null },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    let payload: Record<string, string> = {};
    let resumeFileName: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      payload = {
        jobTitle: String(formData.get("jobTitle") || ""),
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        phone: String(formData.get("phone") || ""),
        portfolioUrl: String(formData.get("portfolioUrl") || ""),
        message: String(formData.get("message") || ""),
      };

      const file = formData.get("resume");
      if (file && file instanceof File && file.size > 0) {
        if (file.type !== "application/pdf") {
          return NextResponse.json(
            { success: false, message: "Resume must be a PDF file.", data: null, meta: null },
            { status: 400 }
          );
        }
        if (file.size > MAX_PDF_BYTES) {
          return NextResponse.json(
            { success: false, message: "Resume PDF must be 5 MB or smaller.", data: null, meta: null },
            { status: 400 }
          );
        }
        const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const resumesDir = path.join(process.cwd(), ".data", "resumes");
        await fs.mkdir(resumesDir, { recursive: true });
        const buffer = Buffer.from(await file.arrayBuffer());
        await fs.writeFile(path.join(resumesDir, safeName), buffer);
        resumeFileName = safeName;
      }
    } else {
      const body = await req.json().catch(() => null);
      if (!body || typeof body !== "object") {
        return NextResponse.json(
          { success: false, message: "Invalid request payload.", data: null, meta: null },
          { status: 400 }
        );
      }
      payload = body;
    }

    const parsed = applicationSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Please check your form fields.",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const saved = await saveApplication({
      ...parsed.data,
      resumeFileName,
    });
    return NextResponse.json(
      {
        success: true,
        message: "Application submitted! Our team will review and reach out.",
        data: { id: saved.id },
        meta: null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to submit application.", data: null, meta: null },
      { status: 500 }
    );
  }
}
