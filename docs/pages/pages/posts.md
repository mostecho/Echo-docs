# 文章列表

`/posts/` 默认开启。支持卡片与列表视图，按分类筛选，每页 24 篇。配置文件为 `src/data/posts.ts`。

## 完整配置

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

## 筛选与可见性

- `defaultView` 可选 `grid` 或 `list`，读者保存的偏好优先。
- `?category=摄影` 可直接定位分类。关闭文章列表页会隐藏首页分类筛选栏。
- `home: false` 仍保留列表入口。其他规则见[文章可见性](../writing/visibility.md)。
