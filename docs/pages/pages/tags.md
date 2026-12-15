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
  minCount: 1, // 文章数达到此值的标签才会显示
  limit: 0,    // 最多显示几个标签，0 显示全部
};
```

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
