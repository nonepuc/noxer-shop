import React from 'react';
import { Product } from '../../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onToggleLike: (id: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onToggleLike,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card">
      <div className="product-card__image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        
        <div className="product-card__badges">
          {product.isHit && (
            <span className="product-card__badge product-card__badge--hit">
              ХИТ
            </span>
          )}
          {product.isNew && (
            <span className="product-card__badge product-card__badge--new">
              NEW
            </span>
          )}
          {product.isPremium && (
            <span className="product-card__badge product-card__badge--premium">
              ПРЕМИУМ
            </span>
          )}
        </div>

        <button
          className={`product-card__like ${product.isLiked ? 'product-card__like--active' : ''}`}
          onClick={() => onToggleLike(product.id)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 17.5L8.825 16.4625C4.5 12.5875 1.75 10.0875 1.75 7.0625C1.75 4.5625 3.6875 2.625 6.1875 2.625C7.575 2.625 8.9125 3.3125 10 4.3625C11.0875 3.3125 12.425 2.625 13.8125 2.625C16.3125 2.625 18.25 4.5625 18.25 7.0625C18.25 10.0875 15.5 12.5875 11.175 16.4625L10 17.5Z"
              fill={product.isLiked ? "#FF6B6B" : "none"}
              stroke={product.isLiked ? "#FF6B6B" : "currentColor"}
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      <div className="product-card__content">
        <h3 className="product-card__name">{product.name}</h3>
        
        <div className="product-card__price-container">
          <div className="product-card__price-row">
            <span className="product-card__price">
              {formatPrice(product.price)} ₽
            </span>
            {discount > 0 && (
              <span className="product-card__discount">
                -{discount}%
              </span>
            )}
          </div>
          {product.originalPrice && (
            <span className="product-card__original-price">
              {formatPrice(product.originalPrice)} ₽
            </span>
          )}
        </div>

        <button className="product-card__buy-btn">
          Выбрать
        </button>
      </div>
    </div>
  );
};
