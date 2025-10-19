import React from 'react';
import { Category } from '../../types';
import './Categories.css';

interface CategoriesProps {
  categories: Category[];
  onCategorySelect: (categoryId: number) => void;
}

export const Categories: React.FC<CategoriesProps> = ({
  categories,
  onCategorySelect,
}) => {
  return (
    <div className="categories">
      <div className="categories__grid">
        {categories.map((category) => (
          <button
            key={category.Category_ID}
            className="categories__item"
            onClick={() => onCategorySelect(category.Category_ID)}
          >
            <div className="categories__image">
              <img
                src={category.Category_Image}
                alt={category.Category_Name}
                loading="lazy"
              />
            </div>
            <span className="categories__name">
              {category.Category_Name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
