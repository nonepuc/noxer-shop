import React from 'react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';
import './SearchResults.css';

interface SearchResultsProps {
  products: Product[];
  searchTerm: string;
  onToggleLike: (id: number) => void;
  onClearSearch: () => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  products,
  searchTerm,
  onToggleLike,
  onClearSearch,
}) => {
  if (products.length === 0) {
    return (
      <div className="search-results search-results--empty">
        <div className="search-results__empty">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="search-results__empty-icon">
            <path d="M56 56L44 44M52 28C52 41.2548 41.2548 52 28 52C14.7452 52 4 41.2548 4 28C4 14.7452 14.7452 4 28 4C41.2548 4 52 14.7452 52 28Z" stroke="#ccc" strokeWidth="4"/>
          </svg>
          <h3 className="search-results__empty-title">Ничего не найдено</h3>
          <p className="search-results__empty-text">
            По запросу "{searchTerm}" товары не найдены
          </p>
          <button 
            className="search-results__clear-btn"
            onClick={onClearSearch}
          >
            Очистить поиск
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="search-results__header">
        <h3 className="search-results__title">
          {searchTerm ? `Результаты поиска: "${searchTerm}"` : 'Все товары'}
        </h3>
        <span className="search-results__count">
          {products.length} {products.length === 1 ? 'товар' : 'товаров'}
        </span>
      </div>
      
      <div className="search-results__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onToggleLike={onToggleLike}
          />
        ))}
      </div>
    </div>
  );
};
