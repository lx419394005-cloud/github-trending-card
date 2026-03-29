# GitHub Trending Card

> 使用 AI Agent 驱动，自动生成小红书风格的 GitHub Trending 热门项目推荐卡片。

## 简介

这是一个 [WorkBuddy](https://www.codebuddy.cn/docs/workbuddy/Overview) Agent Skill，每天自动抓取 GitHub Trending Top 5 项目，由 AI 分析项目内容并生成精美的竖版推荐卡片，适合发布到小红书、微信公众号等社交平台。

## 效果预览

支持 5 种视觉风格：

| 风格 | 说明 |
|------|------|
| Blue（工程文档）| 米白色背景 + 蓝色系，正式技术感 |
| Pixel（像素风）| GitHub Dark 配色，开发者社区风 |
| Twitter（推特暗色）| 蓝色主题，社交媒体风格 |
| Cyberpunk（赛博朋克）| 霓虹渐变，科技感十足 |
| Minimal（简约白卡）| 纯白极简，清晰为主 |

## 功能特性

- **自动抓取**：使用 `web_fetch` 获取 GitHub Trending 实时数据
- **AI 分析**：自动阅读项目 README，生成高质量中文文案
- **小红书语气**：生动有吸引力的爆款文案风格
- **5 种风格**：Top 5 项目分别使用不同视觉风格
- **先审后渲染**：文案先输出给用户确认，再生成图片

## 卡片内容结构

每张卡片包含 4 个核心板块：

| Section | 内容 |
|---------|------|
| Introduction | 一句话介绍项目 |
| What it does | 4 个具体功能点（2×2 网格） |
| Why impressive | 为什么厉害（技术亮点 + 社区热度） |
| For us | 对使用者/运营者的实际价值 |

## 安装使用

### 前置要求

- [WorkBuddy](https://www.codebuddy.cn) 已安装
- 安装 `canvas` 依赖（用于渲染卡片）：

```bash
npm install canvas
```

### 安装 Skill

将此仓库克隆到 WorkBuddy skills 目录：

```bash
git clone https://github.com/lx419394005-cloud/github-trending-card.git \
  ~/.workbuddy/skills/github-trending-card
```

### 使用方式

在 WorkBuddy 对话中触发：

```
生成今日 GitHub Trending 卡片
```

AI 会自动完成：
1. 抓取 GitHub Trending Top 5
2. 阅读每个项目的 README
3. 生成卡片文案供你审核
4. 确认后渲染生成 PNG 图片

## 文件结构

```
github-trending-card/
├── SKILL.md              # Skill 定义文件
├── README.md             # 本文档
├── scripts/              # 卡片渲染模板
│   ├── template-engineering.js    # 工程文档风格
│   ├── template-pixel.js          # 像素风格
│   ├── template-twitter.js        # 推特风格
│   ├── template-cyberpunk.js      # 赛博朋克风格
│   ├── template-minimal.js        # 简约风格
│   └── template-xiaohongshu-engineering.js
└── references/
    └── workflow.md       # 工作流程参考文档
```

## 视觉规范

所有卡片统一元素：
- 右上角：「今日最火」蓝色标签
- 左上角：PROJECT SPEC + OPEN SOURCE 标签
- 右下角：`@小龍在骑车`
- 日期格式：`2026.03.22`

## License

MIT
