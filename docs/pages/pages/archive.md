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
