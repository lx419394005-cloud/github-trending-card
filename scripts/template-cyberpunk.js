/**
 * 赛博朋克 AI 风格模板
 * Cyberpunk AI Style Card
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
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  position: relative;
}

/* 扫描线特效 */
body::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 217, 0.03) 2px,
    rgba(0, 255, 217, 0.03) 4px
  );
  pointer-events: none;
}

.card {
  width: 343px;
  height: 588px;
  background: rgba(22, 33, 62, 0.9);
  border: 2px solid #0f3460;
  border-radius: 0;
  padding: 0;
  position: relative;
  overflow: hidden;
}

/* 霓虹顶边 */
.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #00d9ff, #00ff88, #00d9ff);
}

/* 今日最火标识 */
.trending-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  font-size: 9px;
  font-weight: 700;
  color: #0d1117;
  background: #00d9ff;
  padding: 4px 10px;
  letter-spacing: 1px;
}

/* 内容区 */
.content {
  padding: 48px 18px 0;
}

/* 标题区 */
.header {
  padding-bottom: 12px;
  border-bottom: 1px solid #0f3460;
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
  background: #00d9ff;
  padding: 3px 10px;
  letter-spacing: 0.5px;
}
.header-badge {
  font-size: 8px;
  color: #00d9ff;
  background: transparent;
  padding: 2px 8px;
  border: 1px solid #00d9ff;
  font-weight: 600;
}
.header-date {
  font-size: 9px;
  color: #4a5568;
  margin-left: auto;
}
.project-name {
  font-size: 18px;
  font-weight: 700;
  color: #00d9ff;
  letter-spacing: -0.3px;
  margin-bottom: 2px;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
}
.project-url {
  font-size: 10px;
  color: #718096;
}

/* Star 数据 */
.star-section {
  padding: 14px 0;
  border-bottom: 1px solid #0f3460;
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
  color: #48bb78;
  font-family: 'SF Mono', monospace;
  letter-spacing: -1px;
  text-shadow: 0 0 20px rgba(72, 187, 120, 0.5);
}
.star-label {
  font-size: 9px;
  color: #718096;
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
  color: #00d9ff;
  font-family: 'SF Mono', monospace;
  text-shadow: 0 0 15px rgba(0, 217, 255, 0.5);
}
.star-today-label {
  font-size: 9px;
  color: #718096;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}
.star-divider {
  width: 1px;
  height: 36px;
  background: #0f3460;
}

/* 分区 */
.section {
  padding: 10px 0;
  border-bottom: 1px solid rgba(15, 52, 96, 0.5);
}
.section:last-of-type {
  border-bottom: none;
}
.section-label {
  font-size: 9px;
  font-weight: 600;
  color: #00d9ff;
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
  background: #0f3460;
}
.section-content {
  font-size: 11px;
  color: #a0aec0;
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
  color: #e2e8f0;
  line-height: 1.4;
  padding: 4px 0 4px 12px;
  position: relative;
  background: rgba(0, 217, 255, 0.05);
  padding-left: 10px;
  border: 1px solid rgba(0, 217, 255, 0.2);
}
.feature-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 3px;
  background: #00d9ff;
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
  color: #00d9ff;
  background: transparent;
  padding: 4px 10px;
  border: 1px solid rgba(0, 217, 255, 0.3);
  opacity: 0.8;
}

/* 底部 */
.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #0f3460, #00d9ff, #0f3460);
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
  color: #4a5568;
  font-family: 'SF Mono', 'Menlo', monospace;
}
.wechat-footer {
  font-size: 9px;
  color: #4a5568;
}

/* 装饰 - 角落霓虹圈 */
.corner-glow {
  position: absolute;
  bottom: 40px;
  right: 12px;
  width: 50px;
  height: 50px;
  border: 2px solid #00d9ff;
  border-radius: 50%;
  opacity: 0.2;
}
.corner-glow::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 8px;
  width: 30px;
  height: 30px;
  border: 1px solid #00ff88;
  border-radius: 50%;
  opacity: 0.3;
}
</style>
</head>
<body>
<div class="card">
  <div class="trending-badge">今日最火</div>
  <div class="corner-glow"></div>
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
const htmlPath = path.join(OUTPUT_DIR, '4-cyberpunk-style.html');
fs.writeFileSync(htmlPath, html);
console.log('✓ HTML:', htmlPath);

module.exports = { generateHTML, cardData };