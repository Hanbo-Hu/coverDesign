# 封面制作工具部署说明

## 本地运行与预览

1. 安装 Node.js（推荐 v18+）
   - macOS：`brew install node`
   - Windows：从 nodejs.org 安装 LTS 版本

2. 安装依赖并启动
   - 进入项目目录：`cd CoverDesign`
   - 安装依赖：`npm i`（或 `pnpm i` / `yarn`）
   - 开发模式：`npm run dev`
   - 生产构建：`npm run build`
   - 构建预览：`npm run preview`

> 预览成功后终端会输出本地地址（如 http://localhost:4173/），可直接访问。

## Vercel 一键部署

项目已包含 `vercel.json` 配置，按照以下步骤：

1. 将仓库推送到 GitHub/GitLab/Bitbucket
2. 前往 vercel.com 导入该仓库
3. Framework 选择 `Other`（或自动识别），Build Command 使用 `npm run build`，Output directory 使用 `dist`
4. 完成后 Vercel 会自动构建并生成可访问的线上域名

## 常见问题

- `npm: command not found`：未安装 Node.js，按上述步骤安装后重试
- 端口占用：修改 `vite.config.js` 中的端口或使用 `npm run preview`
- 静态资源路径问题：保持默认 Vite 构建设置即可，`dist` 目录将包含所有静态文件

