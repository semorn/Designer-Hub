import React from 'react';
import './Card.css';

const Card = ({ item, isDarkMode }) => {
  return (
    <div className={`card ${isDarkMode ? 'dark' : ''} icon-right`}>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="card-link">
        <div className="card-header">
          <h3 className="card-title">{item.title}</h3>
          <div className="card-icon">{item.icon}</div>
        </div>
        <p className="card-description">{item.description}</p>
      </a>
    </div>
  );
};

export default Card;