import { NextRequest, NextResponse } from "next/server";
import { createServerClient, type DatabaseProduct } from "@/lib/supabase";
import { formatDatabaseProduct } from "@/lib/resolveImageUrl";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const supabase = createServerClient();

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (!error && data) {
      const product = await formatDatabaseProduct(data as DatabaseProduct);
      return NextResponse.json(product);
    }

    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
