# 标签页

访问 `/tags/`，查看标签云，字号随文章数变化。点击标签进入对应文章列表。

## 完整配置

修改 `src/data/tags.ts` 中的同名对象，保留文件已有的导入。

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

## 合并两个相近的标签

例如旧文里有「摄影」和「拍照」，想统一成「摄影」，在编辑器中搜索 `src/content/posts/`，只改各篇文章头部的 `tags`。同一篇已有两个名字时只保留一个。保存后查看标签页上的文章数量，并检查是否有文章正文仍链接到被移除的旧标签。

首页标签数量由 `homeConfig.tagsLimit` 控制。首页没有出现某个标签时，可以先去标签目录确认归类，再决定是否调整首页数量。
