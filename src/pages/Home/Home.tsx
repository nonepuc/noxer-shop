import React, { useState } from 'react';
import { Header } from '../../components/Header/Header';
import { Banner } from '../../components/Banner/Banner';
import { Categories } from '../../components/Categories/Categories';
import { ProductsGrid } from '../../components/ProductsGrid/ProductsGrid';
import { Navigation } from '../../components/Navigation/Navigation';
import { Filters } from '../../components/Filters/Filters';
import { useProducts } from '../../hooks/useProducts';
import { useSearch } from '../../hooks/useSearch';
import './Home.css';

interface HomeProps {
  onSearchFocus: () => void;
}

export const Home: React.FC<HomeProps> = ({ onSearchFocus }) => {
  const { products, categories, loading, error, filterProducts } = useProducts();
  const { 
    searchTerm, 
    selectedFilters, 
    filteredProducts, 
    updateSearch, 
    toggleFilter, 
    clearFilters 
  } = useSearch(products);
  
  const [activeTab, setActiveTab] = useState('home');
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set());

  const handleSearchSubmit = () => {
    if (searchTerm.trim()) {
      filterProducts({ search: searchTerm.trim() });
    }
  };

  const handleCategorySelect = (categoryId: number) => {
    filterProducts({ category_id: categoryId });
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

  const productsWithLikes = filteredProducts.map(product => ({
    ...product,
    isLiked: likedProducts.has(product.id),
  }));

  if (loading) {
    return (
      <div className="home">
        <Header
          searchTerm={searchTerm}
          onSearchChange={updateSearch}
          onSearchSubmit={handleSearchSubmit}
          onSearchFocus={onSearchFocus}
        />
        <div className="home__loading">
          <div className="home__spinner"></div>
          <p>Загрузка товаров...</p>
        </div>
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="home">
        <Header
          searchTerm={searchTerm}
          onSearchChange={updateSearch}
          onSearchSubmit={handleSearchSubmit}
          onSearchFocus={onSearchFocus}
        />
        <div className="home__error">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Попробовать снова
          </button>
        </div>
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  }

  return (
    <div className="home">
      <Header
        searchTerm={searchTerm}
        onSearchChange={updateSearch}
        onSearchSubmit={handleSearchSubmit}
        onSearchFocus={onSearchFocus}
      />
      
      <main className="home__content">
        {!searchTerm && (
          <>
            <Banner />
            <Categories 
              categories={categories} 
              onCategorySelect={handleCategorySelect}
            />
          </>
        )}
        
        <Filters
          selectedFilters={selectedFilters}
          onFilterToggle={toggleFilter}
          onClearFilters={clearFilters}
        />
        
        <ProductsGrid
          products={productsWithLikes}
          onToggleLike={handleToggleLike}
        />
      </main>
      
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};
