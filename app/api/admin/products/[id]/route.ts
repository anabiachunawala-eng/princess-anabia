import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/adminAuth";
import { createServerClient } from "@/lib/supabase";
import { validateAndNormalizeProductPayload } from "@/lib/validateProductPayload";
import { ensureCategoryExists } from "@/lib/categories";

interface RouteProps {
  params: Promise<{ id: string }>;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function PUT(request: NextRequest, { params }: RouteProps) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!(await verifyAdminSession(session))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    if (!UUID_REGEX.test(id)) {
      return NextResponse.json({ error: "Invalid product ID format" }, { status: 400 });
    }

    const body = await request.json().catch(() => ({}));
    const validated = await validateAndNormalizeProductPayload(body, 0);
    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const canonicalCategory = await ensureCategoryExists(validated.data.category);
    const updatePayload = {
      ...validated.data,
      category: canonicalCategory,
    };

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("products")
      .update(updatePayload)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Supabase update product error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Cache revalidation
    try {
      revalidatePath("/");
      revalidatePath(`/product/${id}`);
      revalidatePath("/sitemap.xml");
      revalidateTag("products");
    } catch (e) {
      console.warn("Revalidation warning:", e);
    }

    return NextResponse.json({ success: true, product: data });
  } catch (error: unknown) {
    console.error("Error updating product:", error);
    const msg = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteProps) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!(await verifyAdminSession(session))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    // If it's not a valid UUID (e.g. legacy demo product "item-1"), it is not in the database anyway
    if (!UUID_REGEX.test(id)) {
      return NextResponse.json({ success: true, message: "Item removed" });
    }

    const supabase = createServerClient();
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Supabase delete product error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Cache revalidation
    try {
      revalidatePath("/");
      revalidatePath(`/product/${id}`);
      revalidatePath("/sitemap.xml");
      revalidateTag("products");
    } catch (e) {
      console.warn("Revalidation warning:", e);
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Error deleting product:", error);
    const msg = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
