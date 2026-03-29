/**
 * Twitter 暗色风格模板
 * Twitter Dark Style Card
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
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #15202b;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.card {
  width: 343px;
  height: 588px;
  background: #192734;
  border-radius: 16px;
  padding: 0;
  position: relative;
  overflow: hidden;
}

/* 顶部蓝色渐变条 */
.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #1d9bf0 0%, #1a5fb0 100%);
}

/* 今日最火标识 */
.trending-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
  background: #1d9bf0;
  padding: 4px 12px;
  border-radius: 4px;
  letter-spacing: 0.5px;
}

/* 头像区 */
.avatar-section {
  position: absolute;
  top: 32px;
  left: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.avatar {
  width: 48px;
  height: 48px;
  background: #38434d;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}
.user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.user-name {
  font-weight: 700;
  font-size: 14px;
  color: #fff;
}
.user-handle {
  font-size: 12px;
  color: #8899a6;
}

/* 内容区 */
.content {
  padding: 100px 18px 0;
}

/* 标题区 */
.header {
  padding-bottom: 12px;
  border-bottom: 1px solid #38434d;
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
  color: #fff;
  background: #1d9bf0;
  padding: 3px 10px;
  border-radius: 4px;
  letter-spacing: 0.5px;
}
.header-badge {
  font-size: 8px;
  color: #1d9bf0;
  background: transparent;
  padding: 2px 8px;
  border: 1px solid #1d9bf0;
  font-weight: 600;
}
.header-date {
  font-size: 9px;
  color: #8899a6;
  margin-left: auto;
}
.project-name {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.3px;
  margin-bottom: 2px;
}
.project-url {
  font-size: 10px;
  color: #8899a6;
}

/* Star 数据 */
.star-section {
  padding: 14px 0;
  border-bottom: 1px solid #38434d;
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
  color: #fff;
  font-family: 'SF Mono', monospace;
  letter-spacing: -1px;
}
.star-label {
  font-size: 9px;
  color: #8899a6;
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
  color: #00ba7c;
  font-family: 'SF Mono', monospace;
}
.star-today-label {
  font-size: 9px;
  color: #8899a6;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-divider {
  width: 1px;
  height: 36px;
  background: #38434d;
}

/* 分区 */
.section {
  padding: 10px 0;
  border-bottom: 1px solid #263340;
}
.section:last-of-type {
  border-bottom: none;
}
.section-label {
  font-size: 9px;
  font-weight: 600;
  color: #1d9bf0;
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
  background: #38434d;
}
.section-content {
  font-size: 11px;
  color: #e7e9ea;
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
  color: #e7e9ea;
  line-height: 1.4;
  padding: 4px 0 4px 12px;
  position: relative;
  background: #1c2732;
  padding-left: 10px;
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
  background: #1d9bf0;
  border-radius: 50%;
}

/* 标签 */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.tag {
  font-size: 10px;
  color: #8899a6;
  background: #1c2732;
  padding: 4px 10px;
  border-radius: 12px;
}

/* 底部 */
.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: #38434d;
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
  color: #8899a6;
  font-family: 'SF Mono', 'Menlo', monospace;
}
.wechat-footer {
  font-size: 9px;
  color: #8899a6;
}
</style>
</head>
<body>
<div class="card">
  <div class="top-bar"></div>
  <div class="trending-badge">今日最火</div>
  <div class="avatar-section">
    <div class="avatar">📡</div>
    <div class="user-info">
      <span class="user-name">GitHub Trending</span>
      <span class="user-handle">@githubtrending</span>
    </div>
  </div>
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
const htmlPath = path.join(OUTPUT_DIR, '3-twitter-style.html');
fs.writeFileSync(htmlPath, html);
console.log('✓ HTML:', htmlPath);

module.exports = { generateHTML, cardData };