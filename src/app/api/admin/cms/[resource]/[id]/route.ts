import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { logAdminActivity, requireAdminMutation } from "@/lib/auth";
import {
  deleteCmsItem,
  isValidCmsResource,
  updateCmsItem,
} from "@/lib/cms-api-handler";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { resource, id } = await params;
  if (!isValidCmsResource(resource)) {
    return NextResponse.json({ error: "Unknown CMS resource." }, { status: 404 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const updated = await updateCmsItem(resource, id, body);
    await logAdminActivity({
      adminId: auth.admin.sub,
      action: `UPDATE_${resource.toUpperCase()}`,
      entityType: resource,
      entityId: id,
      details: `Updated ${resource} record ${id}`,
      req,
    });
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update item.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { resource, id } = await params;
  if (!isValidCmsResource(resource)) {
    return NextResponse.json({ error: "Unknown CMS resource." }, { status: 404 });
  }

  try {
    await deleteCmsItem(resource, id);
    await logAdminActivity({
      adminId: auth.admin.sub,
      action: `DELETE_${resource.toUpperCase()}`,
      entityType: resource,
      entityId: id,
      details: `Deleted ${resource} record ${id}`,
      req,
    });
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete item.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
