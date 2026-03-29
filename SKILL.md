---
name: github-trending-card
description: GitHub Trending 热门项目卡片生成器，使用 Agent 驱动的方式生成小红书风格的 GitHub Trending 推荐卡片
---

# GitHub Trending Card - 热门项目卡片生成器

## 功能说明

根据 GitHub Trending 数据生成小红书风格的竖版项目推荐卡片，包含项目介绍、Star 数据、功能特点和价值分析。

**架构设计**：职责分离模式
- **数据获取**：使用 `web_fetch` 工具
- **内容分析**：Agent AI 分析总结
- **卡片渲染**：`render-card.js` 脚本

## 工作流程

当用户请求"生成 GitHub Trending 卡片"时，Skill 应按以下步骤执行：

### 步骤 1: 使用 web_fetch 获取数据
```javascript
// 使用 web_fetch 工具获取 GitHub Trending 页面
const trendingInfo = await webFetch('https://github.com/trending', '获取 GitHub Trending Top 5 项目的详细信息');
```

### 步骤 2: 分析并生成卡片数据
根据获取到的项目信息，为每个项目生成卡片数据：

```javascript
// 示例卡片数据结构
const cardData = {
  rank: 1,
  name: 'MoneyPrinterV2',
  url: 'github.com/FujiwaraChoki/MoneyPrinterV2',
  totalStars: '18,509',
  todayStars: '+1,772',
  introduction: 'Automate the process of making money online', // 一句话介绍
  features: [
    '自动化赚钱流程',
    '多平台支持',
    '简单易用的配置',
    '开源免费使用'
  ],
  whyImpressive: '在过去24小时获得 +1,772 stars，展现出强劲的增长势头，自动化工具需求旺盛。',
  forUs: '可以研究其自动化架构设计，学习如何将复杂流程自动化。',
  tags: ['GitHub Trending', '自动化', '赚钱工具', 'Python']
};
```

### 步骤 3: 调用渲染脚本生成卡片
```javascript
// 加载渲染模块
const { renderCard } = require('/Volumes/new/Opreate1.0/e-shopping/src/cardstudio/render-card');

// 渲染卡片
const styles = ['blue', 'pixel', 'twitter', 'cyberpunk', 'minimal'];
const outputDir = `/Volumes/new/Opreate1.0/e-shopping/output/trending/${new Date().toISOString().split('T')[0]}`;

for (let i = 0; i < cardDataList.length; i++) {
  await renderCard(cardDataList[i], styles[i], `${outputDir}/${i + 1}-${styles[i]}.png`);
}
```

### 步骤 4: 生成展示页面（可选）
创建一个 index.html 展示所有生成的卡片。

## 卡片内容结构（5个 Section）

| Section | 内容 | 说明 |
|---------|------|------|
| Introduction | 一句话介绍项目 | 项目是做什么的 |
| What it does | 4 个具体功能点 | 2×2 网格布局 |
| Why impressive | 为什么厉害 | 独特点/成绩 |
| For us | 对我们的价值 | 可借鉴的地方 |

## Star 数据展示

- **Total Stars**: 大号等宽字体显示总 star 数
- **Today**: 绿色显示今日新增 star 数

## 视觉规范

### 统一元素
- 右上角: "今日最火" 蓝色标签
- 左上角: PROJECT SPEC + OPEN SOURCE 标签
- 右下角: @小龍在骑车
- 日期格式: 2026.03.22

### 风格选项

1. **Blue (工程文档)** - 米白色背景 + 蓝色 #3b82f6
2. **Pixel (像素风)** - GitHub Dark 配色
3. **Twitter (推特暗色)** - 蓝色主题
4. **Cyberpunk (赛博朋克)** - 霓虹渐变
5. **Minimal (简约白卡)** - 纯白极简

## 核心文件

```
src/cardstudio/
├── render-card.js             # ⭐ 核心渲染脚本（Canvas，无需 Puppeteer）
├── agent-workflow.js          # 工作流定义
├── example-agent-usage.js    # Agent 使用示例
└── README.md                  # 详细文档
```

## 数据结构

```javascript
const cardData = {
  rank: number,           // 排名
  name: string,           // 项目名称
  url: string,           // GitHub URL
  totalStars: string,    // 总 Star 数
  todayStars: string,    // 今日新增 Star
  introduction: string,   // 一句话介绍
  features: string[],    // 4 个功能点
  whyImpressive: string, // 为什么厉害
  forUs: string,         // 对我们的价值
  tags: string[]         // 标签数组
};
```

## 输出目录

```
/Volumes/new/Opreate1.0/e-shopping/output/trending/YYYY-MM-DD/
├── 1-blue.png
├── 2-pixel.png
├── 3-twitter.png
├── 4-cyberpunk.png
├── 5-minimal.png
└── index.html
```

## 微信公众号

所有卡片右下角统一显示: `@小龍在骑车`

## 卡片文案要求（重要）

### 1. 获取项目信息
必须仔细阅读项目的 README，了解项目的真实功能，不能仅凭 GitHub Trending 页面的一句话描述。

### 2. 关键名词说明
对于国内用户可能不清楚的概念要说明：
- Twitter → **X（原 Twitter）**
- YouTube Shorts → **YouTube 短视频**
- 必要时解释什么是联盟营销、自动化发帖等

### 3. 文案语气
- 使用**小红书爆款文案语气**，生动有吸引力
- **不要使用 emoji**
- **一段话说明白，不要分段**
- 不要平淡描述，要突出项目的**核心亮点和价值**

### 4. 内容结构要求

**Introduction（一句话介绍）**
用通俗易懂的话说明项目是做什么的，能解决什么问题。要吸引人，不是干巴巴的技术描述。

**What it does（四大核心功能）**
列出 4 个核心功能点，每个功能一句话，要具体说明能做什么（如"AI 自动剪辑 YouTube 短视频"而不是"视频自动化"）。

**Why impressive（为什么厉害）**
突出项目亮点：
- 技术创新点
- 社区热度数据
- 解决了什么难题
- 今日新增 stars 数量

**For us（对我们的价值）**
站在**使用者/运营者**角度，不是开发者角度：
- 省时间
- 多平台一个工具搞定
- 能赚佣金/变现
- 自动化开发客户
- 小白也能用

**Tags**
选择 5-6 个标签，突出项目类型和亮点，如：`自动化工具` `AI剪辑` `社交媒体` `营销自动化` `副业神器`

### 5. 输出流程
1. 阅读 README 获取详细信息
2. 撰写文案内容
3. **先输出文字给用户审核**
4. 用户确认后再调用渲染脚本生成卡片

## 注意事项

1. **职责分离**：`render-card.js` 只负责渲染，不负责数据获取
2. **使用 web_fetch**：必须使用 `web_fetch` 工具获取 GitHub Trending 数据
3. **AI 分析**：由 Agent 分析项目并生成卡片内容（features、whyImpressive、forUs）
4. **5 种风格**：Top 5 项目分别使用 blue、pixel、twitter、cyberpunk、minimal 风格
5. **先审后渲染**：文案必须先输出给用户审核，满意后再渲染