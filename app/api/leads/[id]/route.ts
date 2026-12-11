import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadStatus } from "@/lib/store";
import { verifyAdminFromRequest } from "@/lib/auth";

const patchSchema = z.object({
  status: z.enum(["new", "contacted", "won", "lost"]),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await verifyAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized", data: null, meta: null },
      { status: 401 }
    );
  }
  try {
    const { id } = await context.params;
    const body = await req.json().catch(() => null);
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid status value.", data: null, meta: null },
        { status: 400 }
      );
    }

    const updated = await updateLeadStatus(id, parsed.data.status);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Lead not found.", data: null, meta: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Lead status updated.",
      data: updated,
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update lead.", data: null, meta: null },
      { status: 500 }
    );
  }
}
