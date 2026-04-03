# Nirvana App - 涅槃应用

## English

### Project Overview

Nirvana App is an interactive web application for visualizing and exploring Chinese historical architecture and cultural heritage. It combines 3D visualization, interactive storytelling, and historical data to provide immersive experiences of traditional Chinese residences and their inhabitants.

The application features multiple perspectives for exploring cultural heritage:
- **House (3D Model)**: Interactive 3D visualization of traditional Chinese architecture with detailed room layouts and hotspot markers
- **People Network**: Visual graph showing relationships and connections between historical figures
- **Timeline**: Chronological exploration of historical events and periods
- **Media Gallery**: Rich multimedia content including images and audio narratives
- **Narrative Scroll**: Immersive storytelling experience with animated content
- **Events**: Significant historical events and their context

### Core Features

- **Interactive 3D Visualization**: Built with Three.js and React Three Fiber for stunning real-time 3D rendering
- **Multi-Project Support**: Extensible architecture supporting multiple cultural heritage sites
- **Responsive Design**: Tailored experience across different screen sizes using Tailwind CSS
- **Theme System**: Customizable visual themes for different projects and regions
- **Smooth Animations**: Framer Motion integration for fluid UI transitions
- **Audio Support**: Interactive audio playback with Howler.js
- **Rich Data Visualization**: D3.js integration for relationship graphs and timelines

### Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **3D Graphics**: Three.js, React Three Fiber
- **UI Components**: Tailwind CSS, Framer Motion
- **State Management**: Zustand
- **Routing**: React Router v7
- **Data Validation**: Zod
- **Visualization**: D3.js
- **Audio**: Howler.js

### Getting Started

#### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

#### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nirvana-app
```

2. Install dependencies:
```bash
npm install
```

#### Development

Start the development server with hot module reloading:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

#### Building

Build the application for production:
```bash
npm run build
```

The optimized build will be generated in the `dist/` directory.

#### Preview

Preview the production build locally:
```bash
npm run preview
```

#### Linting

Check code quality:
```bash
npm run lint
```

---

## 简体中文

### 项目概述

涅槃应用是一个交互式网络应用程序，用于可视化和探索中国历史建筑和文化遗产。它结合了3D可视化、交互式叙事和历史数据，为传统中式住宅及其居住者提供沉浸式体验。

应用程序提供多个视角来探索文化遗产：
- **宅院（3D模型）**: 传统中式建筑的交互式3D可视化，包含详细的房间布局和热点标记
- **人物网络**: 显示历史人物之间关系和联系的可视化图表
- **时间轴**: 按时间顺序探索历史事件和时期
- **媒体库**: 包括图像和音频叙事的丰富多媒体内容
- **叙事卷轴**: 具有动画内容的沉浸式故事体验
- **事件**: 重要历史事件及其背景

### 核心功能

- **交互式3D可视化**: 使用Three.js和React Three Fiber构建，提供令人惊艳的实时3D渲染
- **多项目支持**: 可扩展的架构支持多个文化遗产地点
- **响应式设计**: 使用Tailwind CSS为不同屏幕尺寸提供量身定制的体验
- **主题系统**: 可为不同项目和地区自定义视觉主题
- **平滑动画**: Framer Motion集成实现流畅的UI过渡
- **音频支持**: 使用Howler.js进行交互式音频播放
- **丰富的数据可视化**: D3.js集成用于关系图和时间轴

### 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite
- **3D图形**: Three.js, React Three Fiber
- **UI组件**: Tailwind CSS, Framer Motion
- **状态管理**: Zustand
- **路由**: React Router v7
- **数据验证**: Zod
- **数据可视化**: D3.js
- **音频处理**: Howler.js

### 开始使用

#### 先决条件
- Node.js (推荐v16或更高版本)
- npm 或 yarn

#### 安装

1. 克隆仓库:
```bash
git clone <repository-url>
cd nirvana-app
```

2. 安装依赖:
```bash
npm install
```

#### 开发

使用热模块替换启动开发服务器:
```bash
npm run dev
```

应用将在 `http://localhost:5173` 可用

#### 构建

为生产环境构建应用:
```bash
npm run build
```

优化后的构建文件将生成在 `dist/` 目录中。

#### 预览

在本地预览生产构建:
```bash
npm run preview
```

#### 代码检查

检查代码质量:
```bash
npm run lint
```
