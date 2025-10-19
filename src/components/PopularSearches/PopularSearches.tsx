import React from 'react';
import './PopularSearches.css';

interface PopularSearchesProps {
  searches: string[];
  onSearchSelect: (search: string) => void;
  searchTerm?: string;
}

export const PopularSearches: React.FC<PopularSearchesProps> = ({
  searches,
  onSearchSelect,
  searchTerm = '',
}) => {
  // Фильтруем поисковые запросы по введенному тексту
  const filteredSearches = searchTerm
    ? searches.filter(search =>
        search.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : searches;

  return (
    <div className="popular-searches">
      <h3 className="popular-searches__title">Часто ищут</h3>
      <div className="popular-searches__list">
        {filteredSearches.map((search, index) => (
          <button
            key={index}
            className="popular-searches__item"
            onClick={() => onSearchSelect(search)}
          >
            <span className="popular-searches__text">{search}</span>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none" 
              className="popular-searches__arrow"
            >
              <path 
                d="M6 4L10 8L6 12" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ))}
        {filteredSearches.length === 0 && searchTerm && (
          <div className="popular-searches__empty">
            <p>Ничего не найдено по запросу "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};
