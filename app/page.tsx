"use client";

import React, { useState } from "react";

// استخدام الأنواع (Types) التي قمنا بإنشائها سابقاً مع إضافة حقل القسم للعرض
type ProductWithCategory = {
  id: number;
  name: string;
  desc_text?: string;
  quantity: number;
  price: number;
  image?: string;
  category_name?: string;
};

// بيانات تجريبية مطابقة لبيانات الـ Seed التي أنشأناها في قاعدة البيانات
const SAMPLE_PRODUCTS: ProductWithCategory[] = [
  {
    id: 1,
    name: "Smartphone X",
    desc_text:
      "Latest generation smartphone with 128GB storage.",
    quantity: 50,
    price: 699.99,
    image: "https://unsplash.com",
    category_name: "Electronics",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    desc_text: "Noise-canceling over-ear headphones.",
    quantity: 30,
    price: 149.5,
    image: "https://unsplash.com",
    category_name: "Electronics",
  },
  {
    id: 3,
    name: "Running Shoes",
    desc_text: "Lightweight and comfortable running shoes.",
    quantity: 100,
    price: 85.0,
    image: "https://unsplash.com",
    category_name: "Clothing & Apparel",
  },
  {
    id: 4,
    name: "Cotton T-Shirt",
    desc_text: "100% organic cotton casual t-shirt.",
    quantity: 200,
    price: 19.99,
    image: "https://unsplash.com",
    category_name: "Clothing & Apparel",
  },
  {
    id: 5,
    name: "Blender 3000",
    desc_text:
      "High-speed countertop blender for smoothies.",
    quantity: 25,
    price: 45.0,
    image: "https://unsplash.com",
    category_name: "Home & Kitchen",
  },
  {
    id: 6,
    name: "Sci-Fi Novel",
    desc_text:
      "Best-selling science fiction paperback book.",
    quantity: 150,
    price: 12.99,
    image: "https://unsplash.com",
    category_name: "Books & Stationery",
  },
];

export default function page() {
  const [products] =
    useState<ProductWithCategory[]>(SAMPLE_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  // تصفية المنتجات بناءً على البحث والقسم المختار
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      product.desc_text
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      product.category_name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
        {/* العناوين الرئيسية */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Products
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Explore our latest collection of high-quality
              products.
            </p>
          </div>

          {/* شريط البحث */}
          <div className="mt-4 md:mt-0 w-full md:w-80">
            <label htmlFor="search" className="sr-only">
              Search products
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow shadow-sm text-sm"
            />
          </div>
        </div>

        {/* فلاتر الأقسام السريعة */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* شبكة المنتجات (Product Grid) */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-lg">
              No products found matching your criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* حاوية الصورة وعلامة القسم */}
                <div className="relative aspect-square w-full bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.category_name && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                      {product.category_name}
                    </span>
                  )}
                  {product.quantity <= 0 && (
                    <span className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center text-white font-bold text-sm">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* تفاصيل المنتج */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-semibold text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 flex-1">
                    {product.desc_text ||
                      "No description available for this product."}
                  </p>

                  {/* السعر وحالة التوفر */}
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block font-medium">
                        Price
                      </span>
                      <span className="text-xl font-bold text-slate-900">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        product.quantity > 10
                          ? "bg-emerald-50 text-emerald-700"
                          : product.quantity > 0
                            ? "bg-amber-50 text-amber-700"
                            : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {product.quantity > 10
                        ? "In Stock"
                        : product.quantity > 0
                          ? `Only ${product.quantity} left`
                          : "Sold Out"}
                    </span>
                  </div>

                  {/* زر الإضافة إلى السلة */}
                  <button
                    disabled={product.quantity <= 0}
                    className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <svg
                      xmlns="http://w3.org"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                      />
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
