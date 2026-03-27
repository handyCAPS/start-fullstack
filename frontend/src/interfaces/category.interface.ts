import { Link } from './link.interface';

export interface Category {
  id?: string;
  name: string;
  order: number;
  excludeFromBestof?: boolean;
  links?: Link[];
}
