export interface Product {
  id: string;
  oemNumber: string;
  productName: string;
  productNameZh: string;
  pumpModel: string;
  application: string;
  applicationZh: string;
  engineModel: string;
  images: string[];
  category: ProductCategory;
}

export type ProductCategory =
  | "fuel-pump"
  | "fuel-injection-pump"
  | "high-pressure-pump"
  | "components";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export interface QuoteRequest {
  items: QuoteItem[];
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  message: string;
}

export const CATEGORY_LABELS: Record<ProductCategory, { en: string; zh: string }> = {
  "fuel-pump": { en: "Fuel Pump", zh: "燃油泵" },
  "fuel-injection-pump": { en: "Fuel Injection Pump", zh: "燃油注射泵" },
  "high-pressure-pump": { en: "High Pressure Pump", zh: "高压喷油泵" },
  components: { en: "Components", zh: "零部件" },
};
