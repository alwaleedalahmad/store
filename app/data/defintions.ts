// 1. نوع بيانات جدول الأقسام
export type Category = {
  id: number; // SERIAL (توليد تلقائي)
  name: string;
};

// 2. نوع بيانات جدول المنتجات
export type Product = {
  id: number; // SERIAL (توليد تلقائي)
  name: string;
  desc_text?: string; // اختياري في حال كان الحقل يقبل null
  quantity: number;
  price: number; // يتم تمثيل حقل NUMERIC/DECIMAL كـ number
  image?: string; // اختياري
  category_id?: number | null; // مفتاح خارجي يربط بجدول الأقسام
};

// 3. نوع بيانات جدول العملاء
export type Customer = {
  id: number; // SERIAL (توليد تلقائي)
  name: string;
  email: string;
  pass: string; // كلمة المرور المشفرة
  phone?: string;
  image?: string;
  address?: string;
};

// 4. نوع بيانات جدول رأس السلة
export type Cart = {
  id: number; // SERIAL (توليد تلقائي)
  customer_id?: number | null; // مفتاح خارجي يربط بجدول العملاء
};

// 5. نوع بيانات جدول تفاصيل وعناصر السلة
export type CartItem = {
  id: number; // SERIAL (توليد تلقائي)
  cart_id?: number | null;
  product_id?: number | null;
  quantity: number;
};

// 6. نوع بيانات جدول الطلبات
export type Order = {
  id: number; // SERIAL (توليد تلقائي)
  customer_id?: number | null;
  order_date: Date | string; // يعتمد على كيفية جلبك للتاريخ من الـ DB (كـ Object أو String)
  status:
    | "pending"
    | "shipped"
    | "completed"
    | "cancelled"
    | string; // الحالات المتوقعة للطلب
  total_price: number;
};

// 7. نوع بيانات جدول تفاصيل الطلب
export type OrderItem = {
  id: number; // SERIAL (توليد تلقائي)
  order_id?: number | null;
  product_id?: number | null;
  quantity: number;
  price_at_purchase: number;
};

// أضف هذا التعريف لملف الجداول الخاص بك
export type ProductWithCategory = {
  id: number;
  name: string;
  desc_text: string | null;
  quantity: number;
  price: number;
  image: string | null;
  category_name: string; // قادمة من عملية الـ JOIN
};

