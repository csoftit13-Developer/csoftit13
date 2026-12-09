import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin, logAdminActivity, requireAdminMutation } from "@/lib/auth";
import {
  createCmsItem,
  isValidCmsResource,
  listCmsResource,
  updateSingletonResource,
} from "@/lib/cms-api-handler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resource } = await params;
  if (!isValidCmsResource(resource)) {
    return NextResponse.json({ error: "Unknown CMS resource." }, { status: 404 });
  }

  const data = await listCmsResource(resource);
  return NextResponse.json({ data });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { resource } = await params;
  if (!isValidCmsResource(resource)) {
    return NextResponse.json({ error: "Unknown CMS resource." }, { status: 404 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const item = await createCmsItem(resource, body);
    await logAdminActivity({
      adminId: auth.admin.sub,
      action: `CREATE_${resource.toUpperCase()}`,
      entityType: resource,
      entityId: typeof item === "object" && item && "id" in item ? String(item.id) : "",
      details: `Created item in ${resource}`,
      req,
    });
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, data: item }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create item.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { resource } = await params;
  if (
    resource !== "settings" &&
    resource !== "homepage" &&
    resource !== "about" &&
    resource !== "website-management"
  ) {
    return NextResponse.json(
      { error: "PUT is only supported on singleton resources." },
      { status: 405 }
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const updated = await updateSingletonResource(resource, body);
    await logAdminActivity({
      adminId: auth.admin.sub,
      action: `UPDATE_${resource.toUpperCase()}`,
      entityType: resource,
      entityId: "default",
      details: `Updated ${resource} configuration`,
      req,
    });
    revalidateTag("cms");
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update settings.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
