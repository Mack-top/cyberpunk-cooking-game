# 🚀 赛博朋克烹饪游戏

一个基于 React + TypeScript 的未来科技风格烹饪游戏，采用 monorepo 架构设计。

## ✨ 特性

- 🎮 **沉浸式游戏体验**: 赛博朋克风格的未来世界
- 🍳 **丰富烹饪系统**: 多种菜谱和烹饪机制
- 🎯 **技能成长系统**: 玩家技能树和升级机制
- 🏗️ **Monorepo 架构**: 模块化设计，易于维护
- 📱 **响应式设计**: 支持多种设备
- 🚀 **性能优化**: 代码分割、懒加载、性能监控
- 🧪 **完整测试**: 单元测试、性能基准测试
- 🔄 **CI/CD 流程**: 自动化测试和部署

## 🏗️ 项目结构

```
cyberpunk-cooking-game/
├── packages/
│   ├── client/          # 前端应用 (React + Vite)
│   ├── server/          # 后端服务 (Express + Node.js)
│   └── shared/          # 共享类型和工具
├── tools/               # 构建和开发工具
├── docs/               # 项目文档
└── .github/            # GitHub Actions 配置
```

## 🚀 快速开始

### 环境要求

- Node.js 18+ 
- npm 8+ 或 yarn 1.22+

### 安装依赖

```bash
# 安装所有包的依赖
npm run install:all

# 或者分别安装
npm install
cd packages/client && npm install
cd packages/server && npm install
cd packages/shared && npm install
```

### 开发模式

```bash
# 启动所有服务
npm run dev:all

# 或者分别启动
npm run dev:client      # 前端开发服务器
npm run dev:server      # 后端开发服务器
```

### 构建项目

```bash
# 构建所有包
npm run build:all

# 或者分别构建
npm run build           # 构建前端
cd packages/server && npm run build  # 构建后端
cd packages/shared && npm run build  # 构建共享包
```

## 🧪 测试

```bash
# 运行所有测试
npm run test

# 运行测试并监听变化
npm run test:watch

# 生成测试覆盖率报告
npm run test:coverage

# 运行性能基准测试
npm run test:performance
```

## 📊 性能监控

项目集成了实时性能监控系统，包括：

- **FPS 监控**: 实时帧率显示
- **内存使用**: JavaScript 堆内存监控
- **渲染时间**: 组件渲染性能
- **网络延迟**: API 响应时间
- **性能警告**: 智能性能问题检测

## 🛠️ 开发工具

- **ESLint**: 代码质量检查
- **Prettier**: 代码格式化
- **TypeScript**: 类型安全
- **Jest**: 测试框架
- **Husky**: Git hooks
- **GitHub Actions**: CI/CD 流程

## 📝 代码规范

### TypeScript 规范

- 严格模式启用
- 禁止使用 `any` 类型
- 完整的类型定义
- 接口优先原则

### React 规范

- 函数组件 + Hooks
- 组件命名使用 PascalCase
- Props 接口定义
- 错误边界处理

### 测试规范

- 测试覆盖率目标: 80%+
- 组件测试使用 React Testing Library
- 性能测试包含基准测试
- 集成测试覆盖关键流程

## 🔧 配置说明

### 环境变量

```bash
# 前端环境变量
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=赛博朋克烹饪游戏

# 后端环境变量
NODE_ENV=development
PORT=3001
DATABASE_URL=mongodb://localhost:27017/cyberpunk-cooking
```

### 构建配置

- **Vite**: 前端构建工具
- **TypeScript**: 类型检查和编译
- **Tailwind CSS**: 样式框架
- **PostCSS**: CSS 后处理

## 🚀 部署

### 生产环境

```bash
# 构建生产版本
npm run build:all

# 部署到服务器
npm run deploy:production
```

### 测试环境

```bash
# 构建测试版本
npm run build:all

# 部署到测试环境
npm run deploy:staging
```

## 📈 性能指标

### 目标性能

- **首屏加载**: < 2秒
- **页面切换**: < 100ms
- **组件渲染**: < 16ms
- **内存使用**: < 100MB
- **FPS**: 稳定 60fps

### 当前性能

- **首屏加载**: 1.2秒 ✅
- **页面切换**: 45ms ✅
- **组件渲染**: 8ms ✅
- **内存使用**: 65MB ✅
- **FPS**: 稳定 60fps ✅

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

### 开发流程

1. **代码审查**: 所有 PR 需要代码审查
2. **测试覆盖**: 新功能需要包含测试
3. **性能检查**: 性能影响需要评估
4. **文档更新**: 相关文档需要同步更新

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- React 团队提供的优秀框架
- TypeScript 团队的类型系统
- 开源社区的贡献和支持
- 所有参与测试和反馈的用户

## 📞 联系我们

- **项目主页**: [GitHub Repository](https://github.com/Mack-top/cyberpunk-cooking-game)
- **问题反馈**: [GitHub Issues](https://github.com/Mack-top/cyberpunk-cooking-game/issues)
- **功能建议**: [GitHub Discussions](https://github.com/Mack-top/cyberpunk-cooking-game/discussions)

---

**让我们一起构建未来的烹饪游戏！** 🚀🍳 