/**
 * 像素风 GitHub Dark 风格模板
 * Pixel GitHub Dark Style Card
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
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  background: #0d1117;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.card {
  width: 343px;
  height: 588px;
  background: #161b22;
  border: 4px solid #30363d;
  border-radius: 0;
  padding: 0;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 0 2px #0d1117, 0 0 0 4px #58a6ff, 4px 4px 0 rgba(88, 166, 255, 0.3);
}

/* 像素网格背景 */
.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    linear-gradient(rgba(88, 166, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(88, 166, 255, 0.03) 1px, transparent 1px);
  background-size: 8px 8px;
  pointer-events: none;
}

/* 顶部绿色装饰条 */
.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #238636;
}

/* 今日最火标识 */
.trending-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  font-size: 9px;
  font-weight: 700;
  color: #0d1117;
  background: #58a6ff;
  padding: 4px 10px;
  letter-spacing: 0.5px;
}

/* 像素窗口按钮 */
.window-controls {
  position: absolute;
  top: 24px;
  left: 16px;
  display: flex;
  gap: 6px;
}
.dot {
  width: 10px;
  height: 10px;
  border: 2px solid;
  border-radius: 0;
}
.dot.red { background: #ff5f56; border-color: #e04343; }
.dot.yellow { background: #ffbd2e; border-color: #e09f1f; }
.dot.green { background: #27c93f; border-color: #1da02b; }

/* 内容区 */
.content {
  padding: 48px 18px 0;
}

/* 标题区 */
.header {
  padding-bottom: 12px;
  border-bottom: 1px dashed #30363d;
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
  font-weight: 700;
  color: #0d1117;
  background: #3b82f6;
  padding: 3px 10px;
  letter-spacing: 0.5px;
}
.header-badge {
  font-size: 8px;
  color: #3b82f6;
  background: transparent;
  padding: 2px 8px;
  border: 1px solid #3b82f6;
  font-weight: 600;
}
.header-date {
  font-size: 9px;
  color: #6e7681;
  font-family: 'SF Mono', monospace;
  margin-left: auto;
}
.project-name {
  font-size: 18px;
  font-weight: 700;
  color: #58a6ff;
  letter-spacing: -0.3px;
  margin-bottom: 2px;
  text-shadow: 2px 2px 0 #0d1117;
}
.project-url {
  font-size: 10px;
  color: #8b949e;
}

/* Star 数据 */
.star-section {
  padding: 14px 0;
  border-bottom: 1px dashed #30363d;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}
.star-main {
  text-align: center;
}
.star-value {
  font-size: 26px;
  font-weight: 800;
  color: #f0883e;
  font-family: 'SF Mono', monospace;
  letter-spacing: -1px;
}
.star-label {
  font-size: 9px;
  color: #6e7681;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-today {
  text-align: center;
}
.star-today-value {
  font-size: 16px;
  font-weight: 700;
  color: #27c93f;
  font-family: 'SF Mono', monospace;
}
.star-today-label {
  font-size: 9px;
  color: #6e7681;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-divider {
  width: 1px;
  height: 36px;
  background: #30363d;
}

/* 分区 */
.section {
  padding: 10px 0;
  border-bottom: 1px solid #21262d;
}
.section:last-of-type {
  border-bottom: none;
}
.section-label {
  font-size: 9px;
  font-weight: 600;
  color: #58a6ff;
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
  background: #30363d;
}
.section-content {
  font-size: 11px;
  color: #c9d1d9;
  line-height: 1.6;
}

.feature-list {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 10px;
}
.feature-list li {
  font-size: 10px;
  color: #c9d1d9;
  line-height: 1.4;
  padding: 4px 0 4px 12px;
  position: relative;
  background: #21262d;
  padding-left: 10px;
}
.feature-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 3px;
  background: #58a6ff;
}

/* 标签 */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.tag {
  font-size: 9px;
  color: #8b949e;
  background: #21262d;
  padding: 4px 10px;
  border: 1px solid #30363d;
}

/* 底部 */
.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: #30363d;
}

.footer-info {
  position: absolute;
  bottom: 8px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-date {
  font-size: 9px;
  color: #6e7681;
  font-family: 'SF Mono', 'Menlo', monospace;
}
.wechat-footer {
  font-size: 9px;
  color: #6e7681;
}

/* 像素星星装饰 */
.pixel-stars {
  position: absolute;
  top: 180px;
  right: 16px;
  font-size: 10px;
  color: #58a6ff;
  opacity: 0.15;
  letter-spacing: 3px;
}
</style>
</head>
<body>
<div class="card">
  <div class="top-bar"></div>
  <div class="trending-badge">TRENDING</div>
  <div class="window-controls">
    <div class="dot red"></div>
    <div class="dot yellow"></div>
    <div class="dot green"></div>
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
const htmlPath = path.join(OUTPUT_DIR, '2-pixel-style.html');
fs.writeFileSync(htmlPath, html);
console.log('✓ HTML:', htmlPath);

module.exports = { generateHTML, cardData };