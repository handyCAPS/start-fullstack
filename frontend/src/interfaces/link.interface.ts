import { Category } from "./category.interface";

export interface Link {
  id?: string;
  text: string;
  url: string;
  order: number;
  category: Category;
  visits: number;
  imageUrl?: string;
  description?: string;
}
