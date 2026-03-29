/**
 * 小红书风格 - 米白色工程文件 (竖版)
 * 尺寸: 375 x 500 (小红书标准比例)
 */

const fs = require('fs');
const path = require('path');

const DEFAULT_DATA = {
  title: 'free-programming-books',
  subtitle: '免费编程书籍合集',
  category: 'Documentation',
  status: '● Active',
  techStack: 'Markdown',
  owner: '@EbookFoundation',
  progress: 92,
  summary: '一个收录全球免费编程书籍的 GitHub 项目，包含 50+ 语言版本，累计获得 300k+ Stars',
  tags: ['markdown', 'books', 'learning', 'open-source'],
  date: '2024-03-21'
};

function generateXhsEngineeringCard(data = DEFAULT_DATA) {
  const {
    title,
    subtitle,
    category,
    status,
    techStack,
    owner,
    progress,
    summary,
    tags,
    date
  } = data;

  const tagsHtml = tags.map(tag => `<span class="tag">#${tag}</span>`).join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 375px;
      height: 500px;
      background: #faf8f5;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      position: relative;
      overflow: hidden;
    }

    /* 米白色背景 + 淡格纹 */
    body::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-image:
        linear-gradient(#e8e4dc 1px, transparent 1px),
        linear-gradient(90deg, #e8e4dc 1px, transparent 1px);
      background-size: 16px 16px;
      opacity: 0.4;
    }

    .container {
      position: relative;
      width: 100%;
      height: 100%;
      padding: 20px;
      display: flex;
      flex-direction: column;
    }

    /* 顶部标题区 */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .doc-type {
      font-size: 9px;
      font-weight: 700;
      color: #fff;
      background: #2c5aa0;
      padding: 4px 10px;
      letter-spacing: 1px;
    }

    .doc-version {
      font-size: 9px;
      color: #999;
      font-family: 'Courier New', monospace;
    }

    /* 主内容区 */
    .content {
      background: #fff;
      border: 1.5px solid #3d3d3d;
      border-radius: 8px;
      padding: 18px;
      flex: 1;
      display: flex;
      flex-direction: column;
      box-shadow: 3px 3px 0 rgba(0,0,0,0.08);
    }

    /* 标题 */
    .title {
      font-size: 16px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 4px;
      font-family: 'Courier New', monospace;
    }

    .subtitle {
      font-size: 11px;
      color: #666;
      margin-bottom: 14px;
    }

    .divider {
      height: 1px;
      background: linear-gradient(90deg, #3d3d3d 50%, transparent 50%);
      background-size: 8px 1px;
      margin: 12px 0;
    }

    /* 信息网格 */
    .info-grid {
      display: grid;
      grid-template-columns: 70px 1fr;
      gap: 6px 12px;
      font-size: 10px;
      margin-bottom: 14px;
    }

    .info-label {
      color: #999;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-value {
      color: #1a1a1a;
    }

    .status-text {
      color: #2d8a4e;
      font-weight: 600;
    }

    /* 进度条 */
    .progress-section {
      margin-bottom: 14px;
    }

    .progress-label {
      font-size: 9px;
      color: #999;
      margin-bottom: 5px;
      display: flex;
      justify-content: space-between;
    }

    .progress-bar {
      height: 6px;
      background: #e8e4dc;
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      width: ${progress}%;
      background: linear-gradient(90deg, #2c5aa0, #5a9fd4);
      border-radius: 3px;
    }

    /* 摘要 */
    .summary {
      font-size: 10px;
      color: #555;
      line-height: 1.6;
      padding: 10px;
      background: #f9f7f3;
      border-left: 2px solid #2c5aa0;
      margin-bottom: 14px;
    }

    /* 标签 */
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: auto;
    }

    .tag {
      font-size: 9px;
      color: #555;
      background: #e8e4dc;
      padding: 3px 8px;
      border-radius: 3px;
    }

    /* 底部边框装饰 */
    .footer {
      margin-top: 16px;
      text-align: center;
    }

    .footer-line {
      height: 2px;
      background: linear-gradient(90deg, transparent, #3d3d3d, transparent);
      margin-bottom: 8px;
    }

    .footer-text {
      font-size: 8px;
      color: #ccc;
      font-family: 'Courier New', monospace;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="doc-type">PROJECT SPEC</span>
      <span class="doc-version">${date}</span>
    </div>

    <div class="content">
      <div class="title">${title}</div>
      <div class="subtitle">${subtitle}</div>

      <div class="divider"></div>

      <div class="info-grid">
        <span class="info-label">Category</span>
        <span class="info-value">${category}</span>

        <span class="info-label">Status</span>
        <span class="info-value status-text">${status}</span>

        <span class="info-label">Stack</span>
        <span class="info-value">${techStack}</span>

        <span class="info-label">Owner</span>
        <span class="info-value">${owner}</span>
      </div>

      <div class="progress-section">
        <div class="progress-label">
          <span>PROGRESS</span>
          <span>${progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
      </div>

      <div class="summary">${summary}</div>

      <div class="tags">
        ${tagsHtml}
      </div>
    </div>

    <div class="footer">
      <div class="footer-line"></div>
      <div class="footer-text" style="display: flex; justify-content: space-between; padding: 0 20px;">
        <span>${date}</span>
        <span>@小龍在骑车</span>
      </div>
    </div>
  </div>
</body>
</html>`;
}

// 运行
const data = DEFAULT_DATA;
const html = generateXhsEngineeringCard(data);
const outputPath = path.join(__dirname, '../../../output/cards/xhs-engineering-style.html');
fs.writeFileSync(outputPath, html);
console.log('✓ 生成:', outputPath);

module.exports = { generateXhsEngineeringCard };
