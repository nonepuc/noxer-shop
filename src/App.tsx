import React, { useState } from 'react';
import { Home } from './pages/Home/Home';
import { Search } from './pages/Search/Search';
import './styles/global.css';

type AppView = 'home' | 'search';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');

  const handleSearchFocus = () => {
    setCurrentView('search');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  return (
    <div className="app">
      {currentView === 'home' ? (
        <Home onSearchFocus={handleSearchFocus} />
      ) : (
        <Search onBackToHome={handleBackToHome} />
      )}
    </div>
  );
}

export default App;
