import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteLead, updateLead } from "@/lib/store";
import { verifyAdminFromRequest } from "@/lib/auth";

const patchSchema = z
  .object({
    status: z.enum(["new", "contacted", "won", "lost"]).optional(),
    notes: z.string().max(4000).optional(),
  })
  .refine((v) => v.status !== undefined || v.notes !== undefined, {
    message: "Provide status or notes to update.",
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
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid update payload.",
          data: null,
          meta: null,
        },
        { status: 400 }
      );
    }

    const updated = await updateLead(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Lead not found.", data: null, meta: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Lead updated.",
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

export async function DELETE(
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
    const deleted = await deleteLead(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Lead not found.", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Lead deleted.",
      data: { id },
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete lead.", data: null, meta: null },
      { status: 500 }
    );
  }
}
