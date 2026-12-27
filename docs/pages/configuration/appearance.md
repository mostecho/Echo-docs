# 外观

在[配置面板](panel.md)的「外观与配色」调整主色、字号和默认明暗。以下字段都在 `src/config.ts` 中。

## 配色与动态效果

```ts {2-3}
// themeConfig
accentHue: 32,          // 0–360，32 橙、146 绿、225 蓝、280 紫
defaultTheme: 'system', // system / light / dark
aurora: { enable: true, intensity: 0.7 }, // 亮度 0–1.5
smoothScroll: true,     // 平滑滚动
motion: 'on',           // on / off
viewTransitions: true,  // 站内页面过渡
imageLightbox: true,    // 正文与说说图片灯箱
```

保留默认 `env('PUBLIC_BLOG_THEME')` 写法时，可通过同名环境变量设置明暗。读者保存的选择优先于站点默认，系统“减少动态效果”会限制动画。

## 字体

```ts
// themeConfig.font
proseSize: 1.0625, // rem，约 17px
sans: '"MyFont", system-ui, sans-serif',
heading: '',      // 空字符串沿用正文
mono: 'ui-monospace, monospace',
```

填写字体名后，还需加载对应字体。将文件放入 `public/fonts/`，在 `src/styles/custom.css` 添加。

```css
@font-face {
  font-family: "MyFont";
  src: url("/fonts/my-font.woff2") format("woff2");
  font-display: swap;
}
```

CSS 的 `url()` 需按部署路径填写，例如 `/echo/fonts/my-font.woff2`。

## 外观面板

```ts
// displayConfig
enable: true,    // 面板总开关，面板中也可切换动效
accentHue: true,
aurora: true,
language: true,  // 简体、繁体、English，翻译内建界面文字
```

## 公告

```ts
// announcementConfig
enable: true,
id: 'welcome-2026', // 更换 id 后，关闭过的读者会重新看到
text: '欢迎使用 Echo。',
link: '/posts/writing/', // 空字符串隐藏链接
linkText: '写作教程',
dismissible: true,
```

## 悬浮按钮

```ts
// fabConfig
enable: true,
top: true,     // 返回顶部
comment: true, // 跳到评论区，需要本篇开启评论
```
