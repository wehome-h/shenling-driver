# Copilot Instructions for AI Agents

## 项目架构概览

- 本项目为基于 uni-app 的多页面应用，目录结构以 `pages/`、`subpkg_*`（分包）、`uni_modules/`（第三方/自定义组件）为主。
- 入口文件为 `main.js`，全局样式在 `uni.scss` 和 `fonts.scss`。
- 页面主目录为 `pages/`，分包页面在 `subpkg_*` 目录下，便于按需加载和优化包体积。
- 组件复用通过 `components/` 子目录和 `uni_modules/` 实现。

## 关键开发约定

- 页面文件结构统一为 `index.vue` + `index.scss`，如 `pages/login/index.vue`。
- 分包页面结构与主包一致，便于维护和扩展。
- 全局样式优先使用 `uni.scss`，局部样式用各自的 `index.scss`。
- 组件优先复用 `uni_modules/` 下的官方/自定义组件。
- 路由配置集中在 `pages.json`，分包路由需在该文件声明。

## 构建与调试

- 主要通过 HBuilderX 或 `uni-app` CLI 进行开发、预览和打包。
- 常用命令：
  - `npm run dev:%PLATFORM%` 进行各端开发（如 `dev:h5`, `dev:mp-weixin`）。
  - `npm run build:%PLATFORM%` 进行各端打包。
- 静态资源统一放在 `static/` 目录。

## 重要文件/目录说明

- `App.vue`：全局根组件，挂载全局样式和生命周期。
- `main.js`：应用入口，初始化全局配置。
- `pages.json`：页面路由与分包配置核心文件。
- `manifest.json`：平台适配与打包配置。
- `uni_modules/`：官方/自定义 uni-app 组件。
- `static/`：静态资源（图片、字体等）。

## 组件与模块化

- 推荐将页面内复用组件放在对应 `components/` 子目录。
- 跨页面复用组件建议抽离到 `uni_modules/` 并规范命名。
- 组件通信优先使用 props/emit，复杂场景可用 Pinia（如 `pages/pinia/` 示例）。

## 其他约定

- 遵循 uni-app 官方最佳实践，避免直接操作 DOM。
- 业务逻辑与视图分离，复杂逻辑建议抽离为 JS 模块。
- 统一使用 SCSS 作为样式预处理器。

## 示例

- 新增页面：在 `pages/` 或 `subpkg_xxx/` 下新建 `index.vue` 和 `index.scss`，并在 `pages.json` 注册。
- 新增组件：优先放入 `components/` 或 `uni_modules/`，并按需引入。

---

如需了解更多约定，请参考 `uni-app` 官方文档及本项目目录结构。
