import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/adminAuth";
import ProductForm from "@/components/admin/ProductForm";
import { getAdminCategories } from "@/lib/categories";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminSession(session))) {
    redirect("/admin");
  }

  const categories = await getAdminCategories();

  return <ProductForm mode="new" availableCategories={categories} />;
}
