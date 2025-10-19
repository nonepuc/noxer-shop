import { ApiResponse, FilterParams, Product } from '../types';

const BASE_URL = 'https://noxer-test.ru/webapp/api';

export class ApiService {
  static async getMainData(): Promise<ApiResponse> {
    try {
      const response = await fetch(`${BASE_URL}/products/on_main`);
      if (!response.ok) throw new Error('Failed to fetch main data');
      return await response.json();
    } catch (error) {
      console.error('Error fetching main data:', error);
      throw error;
    }
  }

  static async filterProducts(params: FilterParams): Promise<Product[]> {
    try {
      const url = new URL(`${BASE_URL}/products/filter`);
      url.searchParams.append('per_page', params.per_page?.toString() || '50');
      url.searchParams.append('page', params.page?.toString() || '1');

      const response = await fetch(url.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          search: params.search,
          category_id: params.category_id,
        }),
      });

      if (!response.ok) throw new Error('Failed to filter products');
      const data = await response.json();
      return data.products || [];
    } catch (error) {
      console.error('Error filtering products:', error);
      throw error;
    }
  }
}
