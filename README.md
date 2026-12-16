# Echo 文档

Echo 主题的独立文档站，使用 Astro 生成静态页面。配置示例、文件路径和效果链接与 [Echo-demo](https://github.com/mostecho/Echo-demo) 对照维护。

## 本地预览

需要 Node.js 22.23.4 或更高版本。

```bash
npm ci
npm run dev
# 打开 http://localhost:4332/
```

文档内容在 `docs/`，栏目和顺序在 `scripts/docs.mjs` 的 `docGroups`，页面样式在 `docs/template.html`。

## 地址配置

复制 `.env.example` 为 `.env` 后修改。博客演示站可在另一个终端启动。

```dotenv
# 本地开发时 SITE_URL 可留空，正式构建时填写文档站地址
SITE_URL=https://your-name.github.io/echo-docs/
# 文档里的“查看演示站”和效果链接会跳到此地址
DEMO_URL=https://your-name.github.io/echo/
```

把 `your-name` 和仓库名换成自己的地址，保留末尾斜杠。部署在仓库子路径时，页面、搜索和资源链接会自动添加前缀。

## GitHub Pages

1. 将此目录作为独立仓库提交，默认分支使用 `main`。
2. 在 **Settings → Pages → Source** 选择 **GitHub Actions**。
3. 默认链接到 [Echo 官方演示站](https://mostecho.github.io/Echo-demo/)。使用自己的演示站时，在 **Settings → Secrets and variables → Actions → Variables** 设置 `DEMO_URL`。
4. 推送代码，或在 **Actions** 手动运行部署工作流。

工作流自动读取文档站的 Pages 地址并设置 `SITE_URL`。自定义域名也从 Pages 设置读取。

## 构建

```bash
npm run build
# 自动检查页面、搜索数据、内部链接和锚点，输出到 dist/
npm run preview
# 本地预览上一步的构建结果
```

主题源码单独维护。更新配置字段时，同步修改这里的配置示例和注意事项。
