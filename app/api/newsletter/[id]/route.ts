import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteSubscriber, updateSubscriber } from "@/lib/store";
import { verifyAdminFromRequest } from "@/lib/auth";

const patchSchema = z.object({
  active: z.boolean(),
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
        { success: false, message: "Invalid active flag.", data: null, meta: null },
        { status: 400 }
      );
    }

    const updated = await updateSubscriber(id, parsed.data.active);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Subscriber not found.", data: null, meta: null },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Subscriber updated.",
      data: updated,
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update subscriber.", data: null, meta: null },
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
    const deleted = await deleteSubscriber(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Subscriber not found.", data: null, meta: null },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Subscriber deleted.",
      data: { id },
      meta: null,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete subscriber.", data: null, meta: null },
      { status: 500 }
    );
  }
}
