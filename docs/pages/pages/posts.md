# 文章列表

访问 `/posts/`，按分类筛选文章，切换卡片或列表视图。内容由公开文章自动生成，每页 24 篇。

## 完整配置

修改 `src/data/posts.ts` 中的同名对象，保留文件已有的导入。

```ts {7}
export const postsConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '文章',
  description: '浏览全部文章。',
  icon: 'layers' as IconKey,
  // grid 卡片 / list 列表，读者的选择会保存在浏览器中
  defaultView: 'grid' as 'grid' | 'list',
};
```

文章分类填写方式见 [分类页](categories.md)。首页分页单独在 [首页](home.md) 设置。查看 [文章列表](/posts/)。

## 读者会看到什么

- 照片、旅行类博客可以选 `grid`，文章密集的学习笔记可以选 `list`。修改默认值后，在隐私窗口打开文章列表，避免此前的浏览偏好影响判断。
- 选择一个分类后，浏览器地址带有 `?category=`。直接复制完整地址，就能把筛选后的列表发给别人。
- 想让一篇旧文章从首页消失、仍能在这里找到，可在文章头部加 `home: false`。如果这里也找不到它，请看[文章可见性](../writing/visibility.md)。

关闭文章列表页会同时影响首页分类筛选栏。只想改变首页每页数量时，在「首页布局」修改分页设置，保留列表页即可。
