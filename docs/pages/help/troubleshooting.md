# 常见问题

`npm run doctor` 或 `pnpm run doctor` 检查 Node.js、配置、文章和说说日期、搜索服务及地址冲突。`verify` 还包括类型检查、测试与本地构建。

## 安装

| 提示 | 处理 |
| --- | --- |
| `EBADENGINE` | 核对项目使用的 Node.js 版本，最低 22.23.4 |
| 目标目录非空 | 指定新目录。已有 `package.json` 时可直接在该目录安装依赖 |
| 下载依赖中断 | 保留生成文件，运行 `npm install` 或 `pnpm install` |
| 找不到 Astro 或 TypeScript | 安装开发依赖，使用 `npm ci --include=dev` 或 `pnpm install --prod=false` |
| 锁文件不匹配 | 核对 `package.json` 与锁文件是否同步。主动调整依赖后重新安装并提交锁文件 |

## 开发服务

- **端口占用**　开发服务可用 `npm run dev -- --port 4400` 或 `pnpm run dev --port 4400`。配置面板使用 `ECHO_CONFIG_PORT`。
- **空集合提示**　新站没有文章或说说时，Astro 可能输出 `No files found` 或 `collection is empty`。已有内容时核对 `src/content/` 下的目录和扩展名。
- **清理缓存**　停止开发和预览服务后运行 `node src/lib/echo-cli.mjs clean`。会移除 `dist/`、`.astro/` 和构建缓存。

## 配置未生效

检查[环境变量](../configuration/environment.md)和读者在浏览器保存的外观偏好。修改 `.env` 后重启开发服务，线上站点需要重新构建。面板「暂不生效」标记会指向控制该设置的上级开关。

## 内容与资源

| 现象 | 检查项 |
| --- | --- |
| 文章未生成 | `title`、`date`、重复地址、`draft` 和 [Front Matter](../writing/create.md) |
| 图片或链接 404 | 相对路径、目标页面的锚点、`public/` 下的文件名大小写、[部署前缀](../deployment/github-pages.md#本地模拟仓库路径) |
| 图库为空 | [生成衍生图与清单](../pages/gallery.md)并启用图库 |
| 搜索无结果 | 核对[文章可见性](../writing/visibility.md)。本地和 Pagefind 重新构建，Algolia [同步索引](../services/search.md) |
| 评论未显示 | Twikoo 服务地址、允许来源及[页面开关](../services/comments.md) |
| 图表未显示 | [代码块语言和语法](../widgets/charts.md)、构建日志、浏览器请求 |
