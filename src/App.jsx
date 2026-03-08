import { useState } from 'react';
import Navigation from './components/Navigation';
import Grid from './components/Grid';
import cards from './data/cards.jsx';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('全部书签');

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  // 根据选中的分类过滤卡片
  const filteredCards = selectedCategory === '全部书签' 
    ? cards 
    : cards.filter(card => {
        // 使用toLowerCase()方法将分类名称转换为小写后再进行比较，避免任何大小写或空格的问题
        return card.category.toLowerCase() === selectedCategory.toLowerCase();
      });

  return (
    <div className={`app ${isDarkMode ? 'dark' : ''}`}>
      <Navigation 
        isDarkMode={isDarkMode} 
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />
      <div className="main-content">
        <div className="header">
          <h1 className="page-title"></h1>
          <button 
            className={`dark-mode-toggle ${isDarkMode ? 'dark' : ''}`}
            onClick={toggleDarkMode}
          >
            {isDarkMode ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
                <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
        <div className="search-container">
          <div className="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input type="text" placeholder="在轻量工具中搜索 36 个站点" className="search-input"/>
          </div>
        </div>
        <Grid cards={filteredCards} isDarkMode={isDarkMode} selectedCategory={selectedCategory} />
      </div>
    </div>
  );
}

export default App;
