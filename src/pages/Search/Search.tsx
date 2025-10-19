import React, { useState, useEffect } from 'react';
import { Header } from '../../components/Header/Header';
import { PopularSearches } from '../../components/PopularSearches/PopularSearches';
import { SearchResults } from '../../components/SearchResults/SearchResults';
import { Navigation } from '../../components/Navigation/Navigation';
import { useProducts } from '../../hooks/useProducts';
import { Product } from '../../types';
import './Search.css';

interface SearchProps {
  onBackToHome: () => void;
}

export const Search: React.FC<SearchProps> = ({ onBackToHome }) => {
  const { products, popularSearches, loading, filterProducts } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set());
  const [isSearching, setIsSearching] = useState(false);

  // Локальный поиск среди продуктов
  const performLocalSearch = (query: string): Product[] => {
    if (!query.trim() || !products || products.length === 0) {
      return [];
    }
    
    return products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  // Дебаунс для поиска
  useEffect(() => {
    if (searchTerm.trim()) {
      setIsSearching(true);
      const timeoutId = setTimeout(() => {
        performSearch(searchTerm);
      }, 300);
      return () => clearTimeout(timeoutId);
    } else {
      setShowResults(false);
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchTerm, products]);

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      setIsSearching(false);
      return;
    }
    
    try {
      // Сначала пробуем API
      if (filterProducts) {
        const results = await filterProducts({ search: query.trim() });
        setSearchResults(results || []);
      } else {
        // Fallback к локальному поиску
        const localResults = performLocalSearch(query);
        setSearchResults(localResults);
      }
      setShowResults(true);
    } catch (error) {
      console.error('Search error:', error);
      // Fallback к локальному поиску при ошибке API
      const localResults = performLocalSearch(query);
      setSearchResults(localResults);
      setShowResults(true);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
  };

  const handleSearchSubmit = () => {
    if (searchTerm.trim()) {
      performSearch(searchTerm);
    }
  };

  const handleSearchSelect = (search: string) => {
    setSearchTerm(search);
    // Немедленно выполняем поиск при выборе из популярных
    performSearch(search);
  };

  const handleToggleLike = (productId: number) => {
    setLikedProducts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setShowResults(false);
    setSearchResults([]);
    setIsSearching(false);
  };

  const handleBackClick = () => {
    if (showResults) {
      handleClearSearch();
    } else {
      onBackToHome();
    }
  };

  // Добавляем проверку на существование searchResults
  const productsWithLikes = (searchResults || []).map(product => ({
    ...product,
    isLiked: likedProducts.has(product.id),
  }));

  if (loading) {
    return (
      <div className="search">
        <Header
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
          showSearchMode={true}
          onBackClick={handleBackClick}
        />
        <div className="search__loading">
          <div className="search__spinner"></div>
          <p>Загрузка...</p>
        </div>
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  }

  return (
    <div className="search">
      <Header
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        showSearchMode={true}
        onBackClick={handleBackClick}
      />
      
      <main className="search__content">
        {isSearching ? (
          <div className="search__searching">
            <div className="search__spinner"></div>
            <p>Поиск товаров...</p>
          </div>
        ) : !showResults ? (
          <PopularSearches
            searches={popularSearches || []}
            onSearchSelect={handleSearchSelect}
            searchTerm={searchTerm}
          />
        ) : (
          <SearchResults
            products={productsWithLikes}
            searchTerm={searchTerm}
            onToggleLike={handleToggleLike}
            onClearSearch={handleClearSearch}
          />
        )}
      </main>
      
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};
