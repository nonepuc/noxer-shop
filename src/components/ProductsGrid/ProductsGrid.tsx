import React from 'react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';
import './ProductsGrid.css';

interface ProductsGridProps {
  products: Product[];
  onToggleLike: (id: number) => void;
}

export const ProductsGrid: React.FC<ProductsGridProps> = ({
  products,
  onToggleLike,
}) => {
  return (
    <div className="products-grid">
      <div className="products-grid__container">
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
