export type variant = {
  id: number | string;
  name: string;
  quantity: number;
  hex: string;
  title: string;
};

export interface product {
  id: number;
  title: string;
  description: string;
  image: string;
  category: "camera" | "sensor" | "plan" | "accessory";
  price: number;
  compareAtPrice?: number | null;
  badge?: string;
  learnMore: string;
  quantity?: number;
  variants?: variant[];
  variant: variant;
}
