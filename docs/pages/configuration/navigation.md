# 导航

修改 `src/config.ts` 的 `navConfig`。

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
  { label: '功能演示', href: '/posts/features/', icon: 'sparkles' },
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

图库、工具、时间轴开启后，未写入菜单的页面自动进入“更多”。页面 `enable: false` 会移除对应路由和内建导航入口。

## 图标

```ts
// IconKey 完整清单在 src/config.ts，以下为常用值
'home' | 'layers' | 'archive' | 'folder' | 'tag' | 'book'
'search' | 'user' | 'sparkles' | 'link' | 'message' | 'mail'
'github' | 'x' | 'rss' | 'globe' | 'images' | 'wrench'
'calendar' | 'compass' | 'code' | 'heart' | 'coffee' | 'star'
```

自定义图标需在 `src/components/react/Icon.tsx` 实现，并更新 `IconKey` 类型。
