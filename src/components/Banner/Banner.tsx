import React from 'react';
import './Banner.css';

export const Banner: React.FC = () => {
  return (
    <div className="banner">
      <div className="banner__content">
        <div className="banner__text">
          <h2 className="banner__title">
            ВСЕМ КЛИЕНТАМ<br />ДАРИМ 500 РУБ.
          </h2>
          <p className="banner__subtitle">
            на первый заказ в телеграм-боте
          </p>
          <button className="banner__btn">Подробнее</button>
        </div>
        <div className="banner__images">
          <img 
            src="/images/banner-models.png" 
            alt="Models" 
            className="banner__models"
          />
        </div>
      </div>
    </div>
  );
};
