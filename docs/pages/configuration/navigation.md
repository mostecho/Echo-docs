# 导航

进入[配置面板](panel.md)的「导航与社交」添加菜单，拖动手柄调整顺序。手动修改时，在 `src/config.ts` 找到 `navConfig`。

## 菜单

```ts {4-9}
// navConfig.menu
[
  { label: '首页', href: '/', icon: 'home' },
  {
    label: '文章', icon: 'layers',
    children: [
      { label: '全部文章', href: '/posts/', icon: 'layers' },
      { label: '归档', href: '/archive/', icon: 'archive' },
      { label: '分类', href: '/categories/', icon: 'folder' },
    ],
  },
  { label: '关于', href: '/about/', icon: 'user' },
  { label: 'GitHub', href: 'https://github.com/your-name', icon: 'github' },
  { label: '友链', href: '/friends/', icon: 'link', enable: false },
]
```

数组顺序就是显示顺序，替换时保留需要的全部条目。子菜单支持一层。站内路径从 `/` 开始，外链填写完整网址。

## 标志与工具

```ts
// navConfig
logo: { image: '' }, // 空字符串使用作者头像，可填 /logo.webp
featureGroup: { label: '更多', icon: 'compass' },
tools: {
  search: true, // 还需 searchConfig.enable
  random: true,
  theme: true,
},
```

演示站用独立的 Echo 图标链接到首页，作者卡保留个人头像。要实现相同效果，把图标放入 `public/logo.svg`，将 `logo.image` 设为 `/logo.svg`。导航会将图片裁成圆形，请在四周留白。

图库、工具、时间轴开启后，没有菜单项的页面自动进入“更多”。关闭菜单项的「显示此项」后，入口会隐藏，页面仍可直接访问。页面 `enable: false` 会移除对应路由和内建导航入口。

## 图标

```ts
// IconKey 完整清单在 src/config.ts，以下为常用值
'home' | 'layers' | 'archive' | 'folder' | 'tag' | 'book'
'search' | 'user' | 'sparkles' | 'link' | 'message' | 'mail'
'github' | 'x' | 'rss' | 'globe' | 'images' | 'wrench'
'calendar' | 'compass' | 'code' | 'heart' | 'coffee' | 'star'
```

线条图标定义在 `src/lib/lucide.mjs`，品牌图标定义在 `src/lib/brand-icons.mjs`。
