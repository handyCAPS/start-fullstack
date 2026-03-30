import { Category } from "./category.interface";

export interface Link {
  id?: string;
  text: string;
  url: string;
  order: number;
  categoryId: Category['id'];
  visits: number;
  imageUrl?: string;
  description?: string;
}
