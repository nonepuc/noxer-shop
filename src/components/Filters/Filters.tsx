import React from 'react';
import './Filters.css';

interface FiltersProps {
  selectedFilters: {
    isHit: boolean;
    isNew: boolean;
    isPremium: boolean;
  };
  onFilterToggle: (filterName: 'isHit' | 'isNew' | 'isPremium') => void;
  onClearFilters: () => void;
}

export const Filters: React.FC<FiltersProps> = ({
  selectedFilters,
  onFilterToggle,
  onClearFilters,
}) => {
  const hasActiveFilters = Object.values(selectedFilters).some(Boolean);

  return (
    <div className="filters">
      <div className="filters__container">
        <div className="filters__buttons">
          <button
            className={`filters__button ${selectedFilters.isHit ? 'filters__button--active' : ''}`}
            onClick={() => onFilterToggle('isHit')}
          >
            ХИТ
          </button>
          
          <button
            className={`filters__button ${selectedFilters.isNew ? 'filters__button--active' : ''}`}
            onClick={() => onFilterToggle('isNew')}
          >
            NEW
          </button>
          
          <button
            className={`filters__button ${selectedFilters.isPremium ? 'filters__button--active' : ''}`}
            onClick={() => onFilterToggle('isPremium')}
          >
            ПРЕМИУМ
          </button>
        </div>

        {hasActiveFilters && (
          <button className="filters__clear" onClick={onClearFilters}>
            Сбросить
          </button>
        )}
      </div>
    </div>
  );
};
