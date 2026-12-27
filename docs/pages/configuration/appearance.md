# 外观

`src/config.ts` 中的 `themeConfig` 定义站点默认外观，`displayConfig` 控制读者可调整的选项。

## 配色与明暗

| 配置 | 默认值 | 说明 |
| --- | --- | --- |
| `accentHue` | `32` | 色相 0–360，全站强调色随之变化 |
| `defaultTheme` | `system` | 可通过 `PUBLIC_BLOG_THEME` 设为 `light` 或 `dark` |
| `aurora.enable` | `true` | 背景光晕 |
| `aurora.intensity` | `1` | 光晕强度 0–1.5 |

主色参考　`32` 橙红 · `146` 绿 · `188` 青 · `225` 蓝 · `280` 紫 · `352` 玫红

读者的外观偏好保存在浏览器中，优先于站点默认值。`displayConfig.enable` 控制外观面板，`accentHue`、`aurora`、`language` 分别控制色相、光晕和界面语言选项。

## 动效与阅读

```ts
// themeConfig
smoothScroll: true,     // 平滑滚动
motion: 'on',           // on 或 off
viewTransitions: true,  // 站内页面过渡
imageLightbox: true,    // 文章与说说图片灯箱
```

系统开启「减少动态效果」时，主题会限制动画并停用平滑滚动。

## 字体

```ts
// themeConfig.font
proseSize: 1.0625, // rem，默认约 17px
sans: '',          // 留空使用系统字体
heading: '',       // 留空沿用正文字体
mono: '',          // 代码字体
```

自定义字体需先在 `src/styles/custom.css` 注册，再将 `sans` 设为 `'"MyFont", system-ui, sans-serif'`。

```css
@font-face {
  font-family: "MyFont";
  src: url("/fonts/my-font.woff2") format("woff2");
  font-display: swap;
}
```

CSS 中的 `url()` 需包含部署前缀，例如 `/blog/fonts/my-font.woff2`。

## 公告

```ts
// announcementConfig
enable: true,       // 默认关闭
id: 'summer',
text: '夏日影集已发布。',
link: '/gallery/',  // 留空隐藏链接
linkText: '浏览影集',
dismissible: true,
```

读者关闭后，同一 `id` 的公告不再出现。更换 `id` 可发布新公告。

## 悬浮按钮

`fabConfig.enable` 为总开关。`top` 控制返回顶部，`comment` 控制直达评论区。三项默认开启，评论按钮仅在当前文章允许评论且服务可用时显示。
