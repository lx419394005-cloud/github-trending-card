# CardStudio 工作流程参考

## 1. 获取 GitHub Trending 数据

### 网页抓取
```javascript
// 使用 web_fetch 工具获取 https://github.com/trending
// 解析返回的 repos 数据
```

### 返回数据格式
```javascript
{
  name: 'project-name',
  description: '项目描述',
  url: 'github.com/author/project',
  stars: '1,234',
  todayStars: '+456',
  language: 'JavaScript'
}
```

## 2. 选择项目标准

- 今日 star 增长高的项目
- 有创新性或独特方向
- 对团队有参考价值
- 有清晰的功能描述

## 3. 内容填充规则

### Introduction
- 1句话概括项目本质
- 用中文表达
- 突出核心价值

### What it does
- 4个具体功能点
- 每个点 10-15 字
- 用具体描述而非泛泛而谈

### Why impressive
- 说明项目亮点
- 可以是 star 数量、创新点、独特方向
- 1-2句话

### For us
- 对团队的参考价值
- 可以借鉴的点
- 实际应用场景

## 4. 标签选择

从以下标签库中选择 3-5 个：
- AI / LLM / 端侧AI
- 开源 / 社区维护
- 工具 / 效率
- 学习资源 / 教程
- 框架 / 库
- 平台 / SaaS
- 垂直领域

## 5. 风格选择

| 风格 | 适用场景 |
|------|----------|
| Engineering | 正式、技术感、工程文档风格 |
| Pixel | 开发者社区、技术梗 |
| Twitter | 社交媒体风格 |
| Cyberpunk | 科技、前沿、AI 相关 |
| Minimal | 简洁、清晰为主 |

## 6. 生成与发布

```bash
# 生成 HTML
node src/cardstudio/templates/template-engineering.js

# 生成 PNG (需要 puppeteer)
node src/cardstudio/templates/render-xiaohongshu.js
```

输出位置: `output/cards/`