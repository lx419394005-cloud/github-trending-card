/**
 * 简约白卡风格模板
 * Minimal White Style Card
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
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
  background: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.card {
  width: 343px;
  height: 588px;
  background: #ffffff;
  border-radius: 24px;
  padding: 0;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
}

/* 顶部蓝色装饰 */
.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

/* 今日最火标识 */
.trending-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  background: #667eea;
  padding: 4px 12px;
  border-radius: 12px;
}

/* 装饰圆形 */
.card::before {
  content: '';
  position: absolute;
  top: -30px;
  right: -30px;
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  opacity: 0.1;
}

/* 内容区 */
.content {
  padding: 32px 20px 0;
}

/* 标题区 */
.header {
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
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
  background: #667eea;
  padding: 3px 10px;
  border-radius: 4px;
  letter-spacing: 0.5px;
}
.header-badge {
  font-size: 8px;
  color: #667eea;
  background: transparent;
  padding: 2px 8px;
  border: 1px solid #667eea;
  font-weight: 600;
}
.header-date {
  font-size: 9px;
  color: #aaa;
  margin-left: auto;
}
.project-name {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: -0.3px;
  margin-bottom: 2px;
}
.project-url {
  font-size: 11px;
  color: #86868b;
}

/* Star 数据 */
.star-section {
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
}
.star-main {
  text-align: center;
}
.star-value {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  font-family: 'SF Mono', monospace;
  letter-spacing: -1px;
}
.star-label {
  font-size: 10px;
  color: #86868b;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-today {
  text-align: center;
}
.star-today-value {
  font-size: 18px;
  font-weight: 600;
  color: #34c759;
  font-family: 'SF Mono', monospace;
}
.star-today-label {
  font-size: 10px;
  color: #86868b;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-divider {
  width: 1px;
  height: 40px;
  background: #e5e5e5;
}

/* 分区 */
.section {
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.section:last-of-type {
  border-bottom: none;
}
.section-label {
  font-size: 10px;
  font-weight: 600;
  color: #667eea;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}
.section-content {
  font-size: 12px;
  color: #444;
  line-height: 1.7;
}

.feature-list {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 12px;
}
.feature-list li {
  font-size: 11px;
  color: #444;
  line-height: 1.4;
  padding: 6px 0 6px 14px;
  position: relative;
}
.feature-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 4px;
  background: #667eea;
  border-radius: 50%;
}

/* 标签 */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
.tag {
  font-size: 11px;
  color: #666;
  background: #f5f5f7;
  padding: 6px 14px;
  border-radius: 16px;
}

/* 底部 */
.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

.footer-info {
  position: absolute;
  bottom: 10px;
  left: 18px;
  right: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-date {
  font-size: 10px;
  color: #aaa;
  font-family: 'SF Mono', 'Menlo', monospace;
}
.wechat-footer {
  font-size: 10px;
  color: #aaa;
}
</style>
</head>
<body>
<div class="card">
  <div class="top-bar"></div>
  <div class="trending-badge">今日最火</div>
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
const htmlPath = path.join(OUTPUT_DIR, '5-minimal-style.html');
fs.writeFileSync(htmlPath, html);
console.log('✓ HTML:', htmlPath);

module.exports = { generateHTML, cardData };