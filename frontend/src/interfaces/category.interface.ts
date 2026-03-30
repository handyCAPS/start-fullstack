import { Link } from './link.interface';

export interface Category {
  id?: string | number;
  name: string;
  order: number;
  excludeFromBestof?: boolean;
  links?: Link[];
}
