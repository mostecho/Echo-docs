# 首页

修改 `src/data/home.ts` 中的同名对象。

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

作者卡内容来自 [站点信息](../configuration/site.md)，分类和标签由文章自动汇总。说说轮播需要开启 [说说页](moments.md) 且有内容。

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

置顶文章仅在首页置顶区展示，普通文章单独分页。单篇 `home: false` 从首页列表和首页统计移除，仍可在归档、搜索、RSS 中找到。[文章列表](posts.md) 每页固定 24 篇。

查看 [首页](/)，组合例子见 [个性配置演示](/posts/personalize/)。
