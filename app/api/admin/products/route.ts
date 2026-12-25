import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/adminAuth";
import { createServerClient } from "@/lib/supabase";
import { validateAndNormalizeProductPayload } from "@/lib/validateProductPayload";
import { ensureCategoryExists } from "@/lib/categories";

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!(await verifyAdminSession(session))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const validated = await validateAndNormalizeProductPayload(body, 10);
    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const canonicalCategory = await ensureCategoryExists(validated.data.category);
    const insertPayload = {
      ...validated.data,
      category: canonicalCategory,
    };

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("products")
      .insert(insertPayload)
      .select()
      .single();

    if (error) {
      console.error("Supabase insert product error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Bust Next.js cache so the live store updates immediately
    try {
      revalidatePath("/");
      revalidatePath("/sitemap.xml");
      if (data?.id) {
        revalidatePath(`/product/${data.id}`);
      }
      revalidateTag("products");
    } catch (e) {
      console.warn("Revalidation warning:", e);
    }

    return NextResponse.json({ success: true, product: data }, { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating product:", error);
    const msg = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
