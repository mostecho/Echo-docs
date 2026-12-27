# 归档页

`/archive/` 默认开启。按文章发布日期归档，可独立关闭顶部统计。配置文件为 `src/data/archive.ts`。

## 完整配置

```ts {7}
export const archiveConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '归档',
  description: '按时间浏览文章。',
  icon: 'archive' as IconKey,
  // 顶部显示文章数、字数、分类数和标签数
  stats: true,
};
```

日期来自文章头部的 `date`，填写方式见 [文章字段](../writing/create.md)。查看 [归档页](/archive/)。

## 统计范围

归档按公开文章汇总。把一篇文章设为 `home: false`，仍可从归档找到它。想从归档移除同时保留直达地址，可以用 `hidden: true`。正式构建不包含草稿。外链卡片没有独立文章页，也不进入归档。
