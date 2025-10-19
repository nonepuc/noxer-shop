// src/types/index.ts
export interface Category {
  Category_ID: number;
  Category_Image: string;
  Category_Name: string;
  category_images: string | null;
  parent_category_id: number | null;
  sort_order: number;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  isHit?: boolean;
  isNew?: boolean;
  isPremium?: boolean;
  isLiked?: boolean;
  category_id: number;
}

export interface ApiResponse {
  categories: Category[];
  products: Product[];
  popular_searches: string[];
}

export interface FilterParams {
  search?: string;
  category_id?: number;
  page?: number;
  per_page?: number;
}
