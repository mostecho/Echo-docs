# 首页

首页由文章和个人资料自动生成。调整布局可以打开[配置面板](../configuration/panel.md)的「首页布局」，也可以编辑 `src/data/home.ts` 里的 `homeConfig`。

## 先试着调整首页

| 想看到的效果 | 修改位置 | 怎样确认 |
| --- | --- | --- |
| 让一篇文章出现在顶部大卡片 | 在文章开头的两行 `---` 之间加 `pinned: true` | 回到首页，确认它没有设置 `home: false` 或 `hidden: true` |
| 减少每页的文章数 | [配置面板](../configuration/panel.md) → 首页布局 → 每页文章数 | 普通文章超过这个数量时才会出现下一页，置顶文章单独计算 |
| 隐藏标签卡片 | 首页布局 → 标签卡片 | 已写的标签和标签目录仍保留 |
| 让首页展示说说 | 首页布局 → 首页最新说说，先创建[一条说说](moments.md) | 同时检查说说页已启用，数量大于零 |

刚建站时首页是空的，可以先[写第一篇文章](../getting-started/first-blog.md)，不用手动修改首页模板。

## 完整配置

```ts {18-19}
export const homeConfig = {
  filterBar: true, // 分类筛选条，需开启全部文章页
  filterMax: 5,    // 常用分类数量，按文章数排序
  tiles: {
    profile: true,    // 作者、社交和文章统计
    categories: true,
    tags: true,
  },
  tagsLimit: 8, // 标签卡片最多显示数

  moments: {
    enable: true,
    limit: 5,    // 选最近五条
    interval: 6, // 秒，0 只显示最新一条
  },

  postsPerPage: 12,  // 普通文章分页数，后续地址 /page/2/
  pinnedInterval: 6, // 秒，0 关闭自动切换，保留手动切换
};
```

作者卡内容来自 [站点信息](../configuration/site.md)，其中 `authorConfig.social` 控制联系方式。演示站首页的 GitHub 图标链接到 `Echo-demo` 仓库。分类和标签由文章自动汇总。说说轮播需要开启 [说说页](moments.md) 且有内容。

## 文章置顶

在文章头部设置置顶，数值越大越靠前。

```yaml
---
title: 欢迎阅读
date: 2026-12-16
pinned: true
sticky: 10 # 同时作为排序权重
---
```

首页中，置顶文章集中在置顶区，普通文章单独分页。权重相同时，发布时间较新的靠前。单篇 `home: false` 从首页列表和首页统计移除，仍可在归档、搜索、RSS 中找到。[文章列表](posts.md) 每页固定 24 篇。

## 外链卡片

设置 `external` 和 `sticky`，可让置顶卡片直接打开文档站等外部网站。完整配置见 [外链卡片](../writing/external.md)。外链卡片仅在首页置顶区显示，首页文章数、分类和标签统计仅计算允许在首页展示的站内文章。

查看 [首页](/)。
