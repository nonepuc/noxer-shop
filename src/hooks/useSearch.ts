import { useState, useCallback, useMemo } from 'react';
import { Product } from '../types';

export const useSearch = (products: Product[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<{
    isHit: boolean;
    isNew: boolean;
    isPremium: boolean;
  }>({
    isHit: false,
    isNew: false,
    isPremium: false,
  });

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Фильтр по поисковому запросу
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Фильтры по тегам
    if (selectedFilters.isHit) {
      filtered = filtered.filter(product => product.isHit);
    }
    if (selectedFilters.isNew) {
      filtered = filtered.filter(product => product.isNew);
    }
    if (selectedFilters.isPremium) {
      filtered = filtered.filter(product => product.isPremium);
    }

    return filtered;
  }, [products, searchTerm, selectedFilters]);

  const updateSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const toggleFilter = useCallback((filterName: keyof typeof selectedFilters) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedFilters({
      isHit: false,
      isNew: false,
      isPremium: false,
    });
  }, []);

  return {
    searchTerm,
    selectedFilters,
    filteredProducts,
    updateSearch,
    toggleFilter,
    clearFilters,
  };
};
