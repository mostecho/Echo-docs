# 归档页

访问 `/archive/`，按时间浏览公开文章。

## 完整配置

修改 `src/data/archive.ts` 中的同名对象，保留文件已有的导入。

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

日期来自文章头部的 `date`，填写方式见 [新建文章](../writing/create.md)。查看 [归档页](/archive/)。

## 为什么总数和文章文件数不同

归档按公开文章汇总。把一篇文章设为 `home: false`，仍可从归档找到它。想从归档移除同时保留直达地址，可以用 `hidden: true`。正式构建不包含草稿。外链卡片没有独立文章页，也不进入归档。

从其他博客搬来的文章若都挤在同一天，打开 Markdown 文件检查 `date`。导出文件的日期、Git 提交日期和原始发表日期可能不同。建议先改一篇验证，再批量处理。只想隐藏页首统计，可在配置面板关闭归档统计，文章列表仍然保留。
