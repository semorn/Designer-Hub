import React from 'react';
import Card from './Card';
import './Grid.css';

const Grid = ({ cards, isDarkMode, selectedCategory }) => {
  // 定义分类显示顺序
  const categoryOrder = [
    '我的常用',
    '轻量工具',
    '音视图文',
    '协同办公',
    '知识文档',
    '代码开发',
    'AI智能',
    '图标资源',
    '插画素材',
    '设计系统',
    '设计灵感',
    '高清图库',
    '设计素材',
    '字体资源',
    '品牌标识',
    '色彩配色',
    '设计中心',
    '设计工具',
    'Figma插件',
    '建站工具',
    '趣味站点',
    '个人博客',
    '软件工具',
    '在线学习',
    '社区资讯',
    '数据可视化',
    '云计算',
    '翻译工具',
    '网盘工具',
    '邮箱服务',
    '影视娱乐',
    '数据恢复',
    '其他资源'
  ];

  // 当显示全部书签时，按分类分组
  if (selectedCategory === '全部书签') {
    // 按分类对卡片进行分组
    const groupedCards = cards.reduce((groups, card) => {
      const category = card.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(card);
      return groups;
    }, {});

    return (
      <div className={`grid ${isDarkMode ? 'dark' : ''}`}>
        <div className="all-bookmarks-content">
          {categoryOrder.map((category) => {
            const categoryCards = groupedCards[category];
            if (categoryCards && categoryCards.length > 0) {
              return (
                <div key={category} className="category-section">
                  <h3 className="category-section-title">{category}</h3>
                  <div className="category-section-cards">
                    {categoryCards.map((card) => (
                      <Card key={card.id} item={card} isDarkMode={isDarkMode} />
                    ))}
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    );
  }

  // 普通分类显示
  return (
    <div className={`grid ${isDarkMode ? 'dark' : ''}`}>
      <h2 className="category-title">{selectedCategory}</h2>
      <div className="grid-content">
        {cards.map((card) => (
          <Card key={card.id} item={card} isDarkMode={isDarkMode} />
        ))}
      </div>
    </div>
  );
};

export default Grid;