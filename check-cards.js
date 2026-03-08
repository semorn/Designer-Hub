// 检查卡片数据是否正确加载
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 读取cards.jsx文件内容
const cardsPath = path.join(__dirname, 'src', 'data', 'cards.jsx');
const cardsContent = fs.readFileSync(cardsPath, 'utf8');

// 提取卡片数据
const cardsMatch = cardsContent.match(/const cards = \[(.*?)\];/s);
if (cardsMatch) {
  const cardsArrayStr = cardsMatch[1];
  console.log('Found cards array');
  
  // 检查炫酷网站分类的卡片
  const coolSitesMatch = cardsArrayStr.match(/category: '炫酷网站'/g);
  if (coolSitesMatch) {
    console.log(`Found ${coolSitesMatch.length} cool sites cards`);
  } else {
    console.log('No cool sites cards found');
  }
} else {
  console.log('Could not find cards array');
}
