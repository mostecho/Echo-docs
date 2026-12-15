# 系列页

访问 `/series/`，查看连载文章。文章页同时显示所属系列及阅读顺序。

## 完整配置

修改 `src/data/series.ts` 中的同名对象，保留文件已有的导入。

```ts
export const seriesConfig = {
  enable: true, // 同时控制系列页面、内建导航和文章中的系列导航
  title: '系列',
  description: '按顺序阅读连载文章。',
  icon: 'book' as IconKey,
};
```

## 添加连载

在同一组文章头部填写相同的 `series`，用 `seriesOrder` 指定顺序。

```yaml {4-5}
---
title: 建站第一步
date: 2026-12-16
series: 从零建立博客 # 同系列文章填写相同名称
seriesOrder: 1      # 下一篇填 2，以此类推
---
```

填写 `seriesOrder` 的文章优先按数字升序排列，其余文章排在后面并按发布日期从早到晚排列。文章关闭侧栏时，系列导航显示在正文下方。查看 [系列页](/series/)。
