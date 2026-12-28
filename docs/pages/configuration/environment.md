# 环境变量

常规设置直接保存在 `src/config.ts`。需要为不同部署环境指定不同的值时，再使用环境变量。

面板会标明本地开发和生产环境中生效的站名、明暗、发布地址与评论覆盖项。部署平台单独设置的值只在该平台生效。修改本地变量后重启开发服务。

## 站点

```dotenv
SITE_URL=https://your-name.github.io/blog/
PUBLIC_BLOG_TITLE=山海之间
PUBLIC_BLOG_THEME=system
```

| 变量 | 默认行为 |
| --- | --- |
| `SITE_URL` | 优先于 `siteConfig.publicUrl`。本地开发可留空，GitHub Pages 自动提供 |
| `PUBLIC_BLOG_TITLE` | 留空使用 `siteConfig.title` 中的站点名 |
| `PUBLIC_BLOG_THEME` | `system`，可选 `light`、`dark` |
| `ECHO_CONFIG_PORT` | 配置面板端口 `4399`，通过启动进程的环境传入 |

## 服务

| 功能 | 变量 |
| --- | --- |
| [搜索](../services/search.md) | `PUBLIC_SEARCH_PROVIDER` 默认 `local`，可选 `pagefind`、`algolia` |
| Algolia | `PUBLIC_ALGOLIA_APP_ID`、`PUBLIC_ALGOLIA_INDEX_NAME`、`PUBLIC_ALGOLIA_SEARCH_KEY` |
| [评论](../services/comments.md) | `PUBLIC_COMMENT_PROVIDER`、`PUBLIC_TWIKOO_ENV_ID`、`PUBLIC_TWIKOO_REGION` |
| [说说音乐](../pages/moments.md) | `PUBLIC_METING_API`，保留 `:id` 占位符 |
| [访问统计](../services/analytics.md) | `PUBLIC_UMAMI_SRC`、`PUBLIC_UMAMI_ID`、`PUBLIC_PLAUSIBLE_DOMAIN`、`PUBLIC_GA4_ID`、`PUBLIC_BAIDU_ID`、`PUBLIC_CLARITY_ID` |

`PUBLIC_` 变量可以出现在浏览器中。`ALGOLIA_ADMIN_API_KEY` 仅用于同步索引，不应写入公开变量或提交到仓库。统计服务还需在 `analyticsConfig` 中开启对应开关。
