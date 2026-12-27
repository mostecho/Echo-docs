# 目录结构

## 内容与配置

```text
src/
  config.ts              全站配置
  data/                  页面配置、友链、作品与相册数据
  content/
    posts/               Markdown 与 MDX 文章
    moments/             说说
  styles/custom.css      自定义样式
public/                  按原路径发布的静态文件
assets/gallery-originals/  图库原图
.env.example             环境变量清单
```

`public/images/sea.webp` 在配置和 Markdown 中写作 `/images/sea.webp`。部署到子目录时，主题自动补全站点前缀。图库原图需先[生成展示图](../pages/gallery.md)。

## 主题源码

| 路径 | 作用 |
| --- | --- |
| `src/pages/` | 路由、RSS、搜索索引 |
| `src/views/` | 页面模板 |
| `src/components/` | Astro 与 React 组件 |
| `src/lib/`、`src/scripts/` | 数据处理与浏览器交互 |
| `scripts/` | 配置面板、内容检查和构建工具 |
| `astro.config.mjs` | Astro 集成和构建配置 |
| `echo-theme.json` | 主题文件清单 |

## 版本管理

提交源码、配置和锁文件。npm 使用 `package-lock.json`，pnpm 使用 `pnpm-lock.yaml` 和 `pnpm-workspace.yaml`。`.env`、`node_modules/`、`dist/` 留在本机，静态托管只发布 `dist/`。
