export type Category = 'Manufacturing' | 'Industrial supplies' | 'Construction';
export type Supplier = {
  id: string;
  name: string;
  location: string;
  category: Category;
  products: string[];
  leadTimeDays: number | null;
  certification: string | null;
  unitPrice: number | null;
  verified: boolean;
};
