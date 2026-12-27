# 首页

`src/data/home.ts` 中的 `homeConfig` 控制首页布局。文章按置顶与普通两组展示，独立分页只计算普通文章。

## 布局与分页

```ts {2,3}
export const homeConfig = {
  postsPerPage: 12,
  pinnedInterval: 6,
  filterBar: true,
  filterMax: 5,
  tiles: { profile: true, categories: true, tags: true },
  tagsLimit: 8,
  moments: { enable: true, limit: 5, interval: 6 },
};
```

| 字段 | 行为 |
| --- | --- |
| `postsPerPage` | 每页普通文章数，从第二页起使用 `/page/2/` |
| `pinnedInterval` | 多篇置顶时的轮播间隔，单位秒。`0` 保留手动切换 |
| `filterBar`、`filterMax` | 按文章数量显示常用分类。依赖[文章列表](posts.md) |
| `tiles` | 分别控制[作者](../configuration/site.md)、分类、标签卡片 |
| `tagsLimit` | 首页标签数量，`0` 隐藏卡片，不影响[标签目录](tags.md) |
| `moments` | 预览最近的[说说](moments.md)。`limit: 0` 隐藏，`interval: 0` 只显示最新一条 |

## 文章置顶

```yaml
pinned: true
sticky: 10
```

`sticky` 数值越大越靠前，同权重按发布日期倒序。`home: false` 同时从首页列表和统计移除该篇，保留归档、搜索和 RSS。

[外链卡片](../writing/external.md)仅在置顶区显示，不计入文章、分类或标签统计。[首页示例](/)
