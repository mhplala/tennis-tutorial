# Tennis Tutorial App

一个轻量版网球教程 Web App，基于 React + Vite。

## 本地运行

```bash
npm install
npm run dev
```

## 打包

```bash
npm run build
```

产物会输出到 `dist/`。

## 部署到 GitHub

最简单的方法：
1. 把 `apps/tennis-tutorial` 推到 GitHub 仓库
2. 用 GitHub Actions 或手动把 `dist` 部署到 Pages
3. 因为 `vite.config.js` 已经设置 `base: './'`，静态托管更稳

## 当前内容

- 首页 Hero
- 基础学习路径
- 7 天训练计划
- 新手常见错误
