# 媒体组件

在线试用　[图片与图组](/posts/components/#图片与图组) · [音频与视频](/posts/components/#音频与视频)

演示站的音视频和照片只用于展示。请把自己的图片放入 `public/images/`，音视频放入 `public/media/`，再按实际文件名修改下方路径。

## 图片与图组

```markdown
::img[海岸]{src="/images/coast.webp" alt="海岸线" caption="傍晚的海边" width=1280 height=960}

:::gallery[一组照片]

![海岸](/images/coast.webp)
![夜色](/images/night.webp)

:::
```

`alt` 描述图片内容，`caption` 在图片下方显示图注。`width` 和 `height` 可省略，建议成对填写原图的实际像素尺寸，浏览器可以提前预留位置，减少图片加载时的页面跳动。

`gallery` 将图组缩略图裁成统一比例，启用 `themeConfig.imageLightbox` 后，点缩略图可放大查看。手机横竖屏切换时，打开的图片会重新居中并缩放到可见区域。`gallery-group` 用于分组。行内图片适合头像和小图标，使用以下写法。

```markdown
这是一枚行内图片 :inline-img[头像]{src="/images/avatar.webp"}。
```

`inlineimg / inline_img` 是别名。

## 本地音视频

文件放入 `public/media/`。把 `src` 指向实际的文件。`poster` 是可选的视频封面，暂时没有封面可以去掉这个属性。

```markdown
::audio[我的录音]{src="/media/note.mp3"}

::video[演示录像]{src="/media/demo.mp4" poster="/images/coast.webp"}
```

显示原生播放控件，媒体采用 `preload="none"`，还提供直接打开文件的链接。播放失败时，先点这个链接确认文件存在，再看浏览器是否支持文件的音视频编码。在仓库子路径部署时，`src` 和 `poster` 都从 `/` 写起，主题会加上站点前缀。

## 平台视频

```markdown
::bilibili[示例视频]{id="BV1GJ411x7h7"}
::youtube[示例视频]{id="dQw4w9WgXcQ"}

:::videos[视频分组]

::bvideo[另一个入口]{id="BV1GJ411x7h7"}

:::
```

点击后加载播放器，原站链接始终保留。B 站填写完整 BV 号，YouTube 填 11 位视频 ID。文章内平台视频显示标题和加载按钮，说说的 `bilibili` 字段会自动获取封面。

说说封面配置见 [说说](../pages/moments.md)。
