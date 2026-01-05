# 代码差异展示器

一个基于 React 和 Monaco Editor 的代码差异展示工具，可以直观地显示代码的变更，并支持自动折叠非变更部分。

## 功能特性

- **差异视图**：清晰展示代码的添加、删除和未变更部分
- **模式切换**：支持在差异视图、原始代码和修改后代码之间切换
- **自动折叠**：默认自动折叠非变更部分，突出显示代码修改
- **折叠控制**：可手动控制是否启用自动折叠功能
- **响应式设计**：适配不同屏幕尺寸的设备

## 安装与运行

### 前提条件

- Node.js (v14 或更高版本)
- npm、yarn 或 pnpm 包管理器

### 安装依赖

```bash
npm install
# 或者
yarn install
# 或者
pnpm install
```

### 开发模式运行

```bash
npm run dev
# 或者
yarn dev
# 或者
pnpm dev
```

然后在浏览器中访问 `http://localhost:5173`

### 构建生产版本

```bash
npm run build
# 或者
yarn build
# 或者
pnpm build
```

构建产物将生成在 `dist` 目录中。

## 使用说明

1. **查看代码差异**：默认显示差异视图，红色标记删除的行，绿色标记添加的行
2. **切换显示模式**：点击顶部按钮可以在差异视图、原始代码和修改后代码之间切换
3. **控制折叠行为**：在差异视图中，可以通过复选框控制是否自动折叠非变更部分
4. **手动折叠/展开**：可以通过点击编辑器行号旁的折叠图标手动控制代码折叠状态

## 项目结构

```
EditerCode/
├── public/           # 静态资源文件
├── src/              # 源代码
│   ├── App.jsx       # 主应用组件
│   ├── App.css       # 应用样式
│   ├── index.jsx     # 应用入口
│   └── index.css     # 全局样式
├── .gitignore        # Git忽略配置
├── index.html        # HTML入口
├── package.json      # 项目配置和依赖
├── README.md         # 项目说明
└── vite.config.js    # Vite配置
```

## 技术栈

- React 18
- Vite
- Monaco Editor (react-monaco-editor)

## 自定义代码

要比较自定义代码，可以修改 `App.jsx` 文件中的 `originalCode` 和 `modifiedCode` 常量，分别表示原始代码和修改后的代码。