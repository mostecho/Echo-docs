# 分类页

访问 `/categories/`，查看各分类及最新文章。点击分类进入对应文章列表。

## 完整配置

修改 `src/data/categories.ts` 中的同名对象，保留文件已有的导入。

```ts {6}
export const categoriesConfig = {
  enable: true, // false 关闭分类页面和内建导航
  title: '分类',
  description: '按主题浏览文章。',
  icon: 'folder' as IconKey,
  compactAfter: 6, // 超过此数量时切换为紧凑目录，0 始终紧凑
  featuredLimit: 3, // 紧凑目录的大卡片数量
  previewLimit: 3, // 每张分类卡片列出几篇最新文章
};
```

## 添加分类

在文章头部填写 `category`，相同名称自动归为同类。

```yaml {4}
---
title: 第一篇前端笔记
date: 2026-12-16
category: 前端 # 每篇文章填写一个主分类
---
```

查看 [分类页](/categories/)。
