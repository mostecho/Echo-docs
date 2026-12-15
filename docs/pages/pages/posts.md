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
