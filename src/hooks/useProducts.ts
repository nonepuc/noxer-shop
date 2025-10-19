import { useState, useEffect } from 'react';
import { ApiService } from '../services/api';
import { Product, Category, FilterParams } from '../types';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [popularSearches, setPopularSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState(true); // Изначально true
  const [error, setError] = useState<string | null>(null);

  const loadMainData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await ApiService.getMainData();
      setCategories(data.categories || []);
      setProducts(data.products || []);
      setPopularSearches(data.popular_searches || []);
    } catch (err) {
      setError('Ошибка загрузки данных');
      console.error('Error loading main data:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = async (params: FilterParams): Promise<Product[]> => {
    try {
      const filteredProducts = await ApiService.filterProducts(params);
      return filteredProducts || [];
    } catch (err) {
      console.error('Error filtering products:', err);
      // Возвращаем пустой массив вместо выброса ошибки
      return [];
    }
  };

  useEffect(() => {
    loadMainData();
  }, []);

  return {
    products,
    categories,
    popularSearches,
    loading,
    error,
    filterProducts,
    loadMainData,
  };
};
