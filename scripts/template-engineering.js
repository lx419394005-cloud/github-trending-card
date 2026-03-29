/**
 * 米白色工程文档风格模板
 * Engineering Document Style Card
 *
 * 统一内容结构:
 * - PROJECT SPEC + OPEN SOURCE 标签
 * - 项目名称 + URL
 * - Star 数据 (Total + Today)
 * - Introduction
 * - What it does
 * - Why impressive
 * - For us
 * - 标签
 * - @小龍在骑车
 */

const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '../../output/cards');

// project-nomad 卡片数据
const cardData = {
  name: 'project-nomad',
  url: 'github.com/Crosstalk-Solutions/project-nomad',

  // Star 数据
  totalStars: '9,200+',
  todayStars: '+2,054',

  // Introduction - 一句话介绍项目
  introduction: '一个自包含的离线生存工具箱，内置关键工具、知识库和 AI 助手，随时随地保持信息获取和能力提升。',

  // What it does - 具体做什么
  features: [
    '离线可用的生存知识数据库',
    '内置 AI 助手提供实时建议',
    '关键工具集成（指南针、天气等）',
    '自包含设计，无需网络连接'
  ],

  // Why impressive - 为什么厉害
  whyImpressive: '创新性地将 AI 与离线生存场景结合，2天内获得 2000+ stars，GitHub Trending 榜首，体现了一种全新的应用方向。',

  // For us - 对我们的价值
  forUs: '探索端侧 AI + 垂直领域知识库的结合模式，可参考其离线优先的产品设计思路。',

  // 标签
  tags: ['AI', '离线工具', '生存指南', '端侧部署']
};

function generateHTML(data) {
  const featureItems = data.features.map(f => `<li>${f}</li>`).join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  width: 375px;
  height: 620px;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #f5f3ef;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.card {
  width: 343px;
  height: 588px;
  background: #ffffff;
  border: 1px solid #d0ccc4;
  border-radius: 4px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  padding: 0;
  position: relative;
  overflow: hidden;
}

.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6 0%, #60a5fa 50%, #3b82f6 100%);
}

.trending-badge {
  position: absolute;
  top: 12px;
  right: 14px;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
  background: #3b82f6;
  padding: 4px 12px;
  letter-spacing: 1px;
}

.corner-deco {
  position: absolute;
  bottom: 50px;
  right: 12px;
  width: 60px;
  height: 60px;
  opacity: 0.08;
}
.corner-circle {
  width: 60px;
  height: 60px;
  border: 3px solid #3b82f6;
  border-radius: 50%;
  position: absolute;
}
.corner-circle:nth-child(2) {
  width: 40px;
  height: 40px;
  top: 10px;
  left: 10px;
  border-color: #60a5fa;
}
.corner-circle:nth-child(3) {
  width: 20px;
  height: 20px;
  top: 20px;
  left: 20px;
  background: #3b82f6;
  border: none;
  border-radius: 50%;
}

.pixel-stars {
  position: absolute;
  top: 200px;
  right: 18px;
  font-size: 12px;
  color: #3b82f6;
  opacity: 0.2;
  letter-spacing: 4px;
}

.content {
  padding: 18px 20px 0;
}

.header {
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e2dd;
  margin-bottom: 0;
}
.header-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.header-tag {
  font-size: 9px;
  font-weight: 600;
  color: #fff;
  background: #3b82f6;
  padding: 3px 10px;
  border-radius: 2px;
  letter-spacing: 0.5px;
}
.header-badge {
  font-size: 8px;
  color: #3b82f6;
  background: #f0f7ff;
  padding: 2px 8px;
  border: 1px solid #cce4ff;
  font-weight: 600;
}
.header-date {
  font-size: 9px;
  color: #aaa;
  font-family: 'SF Mono', 'Menlo', monospace;
  margin-left: auto;
}
.project-name {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: -0.3px;
  margin-bottom: 2px;
}
.project-url {
  font-size: 10px;
  color: #888;
}

.star-section {
  padding: 14px 0;
  border-bottom: 1px solid #e5e2dd;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}
.star-main {
  text-align: center;
}
.star-value {
  font-size: 28px;
  font-weight: 800;
  color: #1a1a1a;
  font-family: 'Courier New', 'SF Mono', 'Menlo', monospace;
  letter-spacing: -2px;
}
.star-label {
  font-size: 9px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-today {
  text-align: center;
}
.star-today-value {
  font-size: 18px;
  font-weight: 700;
  color: #2d7d46;
  font-family: 'Courier New', 'SF Mono', 'Menlo', monospace;
}
.star-today-label {
  font-size: 9px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-divider {
  width: 1px;
  height: 36px;
  background: #e5e2dd;
}

.section {
  padding: 10px 0;
  border-bottom: 1px solid #f0ede8;
}
.section:last-of-type {
  border-bottom: none;
}
.section-label {
  font-size: 9px;
  font-weight: 600;
  color: #3b82f6;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.section-label::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e8e5df;
}
.section-content {
  font-size: 11.5px;
  color: #444;
  line-height: 1.7;
}

.feature-list {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 12px;
}
.feature-list li {
  font-size: 10.5px;
  color: #444;
  line-height: 1.4;
  padding: 4px 0 4px 14px;
  position: relative;
  background: #fafafa;
  padding-left: 12px;
  border-radius: 2px;
}
.feature-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 3px;
  background: #666;
  border-radius: 50%;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.tag {
  font-size: 10px;
  color: #555;
  background: #f5f3ef;
  padding: 4px 10px;
  border-radius: 12px;
  border: 1px solid #e0ddd6;
}

.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #888 0%, #ccc 50%, #888 100%);
}

.footer-info {
  position: absolute;
  bottom: 8px;
  left: 16px;
  right: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-date {
  font-size: 9px;
  color: #999;
  font-family: 'SF Mono', 'Menlo', monospace;
}
.wechat-footer {
  font-size: 9px;
  color: #999;
}
</style>
</head>
<body>
<div class="card">
  <div class="top-bar"></div>
  <div class="trending-badge">今日最火</div>
  <div class="corner-deco">
    <div class="corner-circle"></div>
    <div class="corner-circle"></div>
    <div class="corner-circle"></div>
  </div>
  <div class="pixel-stars">★ ★ ★</div>
  <div class="content">
    <div class="header">
      <div class="header-top">
        <span class="header-tag">PROJECT SPEC</span>
        <span class="header-badge">OPEN SOURCE</span>
        <span class="header-date">${new Date().toISOString().slice(0,10).replace(/-/g,'.')}</span>
      </div>
      <div class="project-name">${data.name}</div>
      <div class="project-url">${data.url}</div>
    </div>
    <div class="star-section">
      <div class="star-main">
        <div class="star-value">${data.totalStars}</div>
        <div class="star-label">Total Stars</div>
      </div>
      <div class="star-divider"></div>
      <div class="star-today">
        <div class="star-today-value">${data.todayStars}</div>
        <div class="star-today-label">Today</div>
      </div>
    </div>
    <div class="section">
      <div class="section-label">Introduction</div>
      <div class="section-content">${data.introduction}</div>
    </div>
    <div class="section">
      <div class="section-label">What it does</div>
      <ul class="feature-list">
        ${featureItems}
      </ul>
    </div>
    <div class="section">
      <div class="section-label">Why impressive</div>
      <div class="section-content">${data.whyImpressive}</div>
    </div>
    <div class="section">
      <div class="section-label">For us</div>
      <div class="section-content">${data.forUs}</div>
    </div>
    <div class="tags">
      ${data.tags.map(t => `<span class="tag">${t}</span>`).join('')}
    </div>
  </div>
  <div class="footer-info">
    <span class="footer-date">${new Date().toISOString().slice(0,10).replace(/-/g,'.')}</span>
    <span class="wechat-footer">@小龍在骑车</span>
  </div>
  <div class="footer"></div>
</div>
</body>
</html>`;
}

// 输出文件
const html = generateHTML(cardData);
const htmlPath = path.join(OUTPUT_DIR, '1-engineering-style.html');
fs.writeFileSync(htmlPath, html);
console.log('✓ HTML:', htmlPath);

module.exports = { generateHTML, cardData };