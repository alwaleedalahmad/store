// components/ProductGrid.tsx
"use client";

import React from "react";
import {
  useSearchParams,
  useRouter,
  usePathname,
} from "next/navigation";
import { ProductWithCategory } from "@/app/data/defintions";

interface ProductGridProps {
  initialProducts: ProductWithCategory[];
}

export default function ProductGrid({
  initialProducts,
}: ProductGridProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // جلب القيم الحالية من الرابط مباشرة
  const currentCategory =
    searchParams.get("category") || "All";
  const currentSearch = searchParams.get("search") || "";

  // دالة لتحديث الرابط عند البحث أو تغيير القسم
  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value && value !== "All") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    replace(`${pathname}?${params.toString()}`);
  };

  // تصفية المنتجات بناءً على قيم الرابط
  const filteredProducts = initialProducts.filter(
    (product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(currentSearch.toLowerCase()) ||
        (product.desc_text &&
          product.desc_text
            .toLowerCase()
            .includes(currentSearch.toLowerCase()));
      const matchesCategory =
        currentCategory === "All" ||
        product.category_name === currentCategory;
      return matchesSearch && matchesCategory;
    },
  );

  const categories = [
    "All",
    "Electronics",
    "Clothing & Apparel",
    "Home & Kitchen",
    "Books & Stationery",
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 text-slate-800">
      <div className="max-w-7xl mx-auto">
        {/* شريط البحث الديناميكي */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              <span className="relative">
                <span
                  className="absolute -inset-1 block -skew-y-3 bg-pink-500"
                  aria-hidden="true"
                ></span>
                <span className="relative text-white">
                  mayar
                </span>
              </span>
            </h1>
          </div>
          <div className="mt-4 md:mt-0 w-full md:w-80">
            <input
              type="text"
              placeholder="Search products..."
              defaultValue={currentSearch}
              onChange={(e) =>
                updateParams("search", e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        {/* أزرار الأقسام الديناميكية */}
        <div className="flex flex-wrap gap-2 mb-8 ">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                updateParams("category", category)
              }
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase cursor-pointer ${
                currentCategory === category
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 border"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* شبكة عرض المنتجات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl border p-5  cursor-pointer shadow-sm"
            >
              <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden mb-4">
                <img
                  src={
                    product.image || "https://picsum.photos"
                  }
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform"
                />
              </div>
              <h3 className="font-semibold text-slate-900">
                {product.name}
              </h3>
              <p className="text-xl font-bold mt-2 group-hover:text-indigo-600 transition-all">
                ${Number(product.price).toFixed(2)}
              </p>

              {/* زر الإضافة إلى السلة التفاعلي */}
              <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-indigo-800 transition-all">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
