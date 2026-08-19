import { getProductsWithCategory } from "../data/data";
import ProductGrid from "../components/ProductGrid/ProductGrid"; 
export const dynamic = "force-dynamic"; 

export const revalidate = 0; // لضمان جلب البيانات حية دائماً عند تحديث الصفحة

export default async function ProductsPage() {
  // جلب البيانات باستخدام الـ serverless client الخاص بك
  const liveProducts = await getProductsWithCategory();

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* تمرير البيانات للمكون الأمامي */}
      <ProductGrid initialProducts={liveProducts} />
    </main>
  );
}
