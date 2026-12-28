# 配置总览

全站设置在 `src/config.ts`，各页面独立配置在 `src/data/`。本地面板和源码编辑使用同一套文件，日常使用无需创建 `.env`。

## 快速配置

```bash npm
npm run config
```

```bash pnpm
pnpm run config
```

[配置面板](../configuration/panel.md)支持搜索、预览和批量保存。也可以用一条命令设置站点名、作者、简介和主色。

```bash
node scripts/setup.mjs --title "山海之间" --name "南屿" --bio "摄影与旅行" --hue 188
```

## 全站

| 设置 | 配置对象 | 作用 |
| --- | --- | --- |
| [站点](../configuration/site.md) | `siteConfig` | 名称、摘要、图标、建站日期 |
| [作者](../configuration/site.md#作者资料) | `authorConfig` | 头像、个人简介、社交链接 |
| [外观](../configuration/appearance.md) | `themeConfig`、`displayConfig` | 默认样式、读者可调选项 |
| [导航](../configuration/navigation.md) | `navConfig` | 菜单、图标与快捷入口 |
| [页脚与收录](../configuration/footer.md) | `footerConfig`、`seoConfig` | 署名、分享图、RSS、站点地图 |
| [搜索](../services/search.md) | `searchConfig` | 搜索源、索引范围、结果数量 |

[全部面板字段与默认值](../configuration/fields.md)

## 页面

| 配置文件 | 主要选项 |
| --- | --- |
| [home.ts](../pages/home.md) | 首页卡片、文章分页、置顶轮播、说说预览 |
| [article.ts](../pages/article.md) | 文章目录、作者卡、版权、分享、相关推荐 |
| [about.ts](../pages/about.md) | 简介、技能、经历、作品与手记 |
| [moments.ts](../pages/moments.md) | 说说列数、音乐接口、回复 |
| [gallery.ts](../pages/gallery.md) | 照片墙、相册与分组 |

默认开启文章列表、归档、分类、标签、系列、说说和关于页。友链、留言板、图库、工具和时间轴按需开启。页面的 `enable` 同时控制路由及内建导航入口。

## 配置优先级

- **站点名称**　`PUBLIC_BLOG_TITLE` 优先于 `siteConfig.title` 的备用值。
- **明暗模式**　读者偏好优先，其次为 `PUBLIC_BLOG_THEME` 和站点默认值。
- **文章侧栏**　单篇 `sidebarPosts` 覆盖全站推荐，空数组只隐藏该篇推荐。
- **部署地址**　GitHub Pages 自动提供 `SITE_URL`。其他平台可在「站点与作者」填写完整发布地址。部署平台传入的 `SITE_URL` 优先。
