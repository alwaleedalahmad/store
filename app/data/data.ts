import { neon } from "@neondatabase/serverless";
import {
  Customer,
  ProductWithCategory,
} from "./defintions";
import { unstable_noStore as noStore } from "next/cache";



export async function getCustomers(): Promise<Customer[]> {
  const sql = neon(process.env.DATABASE_URL!);
  const data = await sql`SELECT * FROM Customers` as Customer[];
  return data;
}

export async function getProductsWithCategory(): Promise<
  ProductWithCategory[]
> {
  noStore(); 
  const sql = neon(process.env.DATABASE_URL!);
  const data = await sql`
  SELECT 
    p.id, 
    p.name, 
    p.desc_text, 
    p.quantity, 
    p.price, 
    p.image, 
    c.name as category_name
  FROM Products p
  LEFT JOIN Category c ON p.category_id = c.id
  ORDER BY p.id DESC
` as ProductWithCategory[];

  return data;
}
