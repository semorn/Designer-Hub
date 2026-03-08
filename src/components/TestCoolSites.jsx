import React from 'react';
import cards from '../data/cards.jsx';

const TestCoolSites = () => {
  console.log('TestCoolSites component rendered');
  console.log('Total cards:', cards.length);
  
  const coolSitesCards = cards.filter(card => {
    console.log('Checking card:', card.category);
    return card.category === '炫酷网站';
  });
  
  console.log('Cool sites cards:', coolSitesCards);
  console.log('Cool sites cards length:', coolSitesCards.length);
  
  return (
    <div>
      <h2>测试炫酷网站卡片</h2>
      <p>总卡片数: {cards.length}</p>
      <p>炫酷网站卡片数: {coolSitesCards.length}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {coolSitesCards.map((card) => (
          <div key={card.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <p>{card.url}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestCoolSites;