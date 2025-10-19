import React, { useState } from 'react';
import './Header.css';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onSearchSubmit: () => void;
  onSearchFocus?: () => void;
  showSearchMode?: boolean;
  onBackClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  onSearchFocus,
  showSearchMode = false,
  onBackClick,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const handleInputFocus = () => {
    if (onSearchFocus) {
      onSearchFocus();
    }
  };

  const handleBackClick = () => {
    if (onBackClick) {
      onBackClick();
    }
  };

  if (showSearchMode) {
    return (
      <header className="header header--search">
        <div className="header__container">
          <button className="header__back-btn" onClick={handleBackClick}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 5L7.5 10L12.5 15" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>

          <form className="header__search header__search--full" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Найти товары"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="header__search-input"
              autoFocus
            />
            {searchTerm && (
              <button 
                type="button" 
                className="header__clear-btn"
                onClick={() => onSearchChange('')}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            )}
          </form>

          <button className="header__menu-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 10H17M3 5H17M3 15H17" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="header">
      <div className="header__container">
        <button className="header__back-btn">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 5L7.5 10L12.5 15" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>

        <div className="header__logo">
          <div className="header__logo-icon">
            <span>NN</span>
          </div>
          <span className="header__logo-text">наш гу-канал</span>
        </div>

        <form className="header__search" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Поиск товаров"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={handleInputFocus}
            className="header__search-input"
          />
          <button type="submit" className="header__search-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M19 19L13 13M15 8A7 7 0 1 1 1 8A7 7 0 0 1 15 8Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </form>

        <button className="header__menu-btn">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 10H17M3 5H17M3 15H17" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </div>
    </header>
  );
};
