# 标签页

`/tags/` 默认开启。标签云按文章数调整字号。配置文件为 `src/data/tags.ts`。

## 完整配置

```ts {6-7}
export const tagsConfig = {
  enable: true, // false 关闭标签页面和内建导航
  title: '标签',
  description: '按关键词浏览文章。',
  icon: 'tag' as IconKey,
  featuredLimit: 8, // 热度排序下重点展示的数量，0 不强调
  minCount: 1, // 文章数达到此值的标签才会显示
  limit: 0,    // 最多显示几个标签，0 显示全部
};
```

目录上限只影响标签页。首页卡片另用 [首页设置](home.md) 的 `homeConfig.tagsLimit`。两处填 0 的含义不同，目录不限制数量，首页则隐藏卡片。

## 添加标签

在文章头部填写 `tags`，一篇文章可填写多个标签。

```yaml {4}
---
title: 使用 Astro
date: 2026-12-16
tags: [Astro, TypeScript] # 相同名称自动汇总
---
```

查看 [标签页](/tags/)。
