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

音频会先请求时长等信息。点击圆形播放键开始，拖动进度条可以定位。窄屏保留静音键，音量可用设备按键调节。禁用脚本或加载失败时会保留浏览器控件。本地视频保留原生控制栏和全屏功能，播放前只展示你设置的封面。

播放器标题右侧的 ↗ 可以在新标签页打开媒体原文件。若播放失败，先用它检查路径，再检查设备是否支持文件编码。显示空白时长时，也可以检查托管服务是否支持分段请求。站内路径从 `/` 写起，主题会为 `src` 和 `poster` 添加部署前缀。

## 平台视频

```markdown
::bilibili[示例视频]{id="BV14m421u7RQ"}

:::videos[视频分组]

::bvideo[另一个入口]{id="BV14m421u7RQ"}

:::
```

平台播放器仅支持哔哩哔哩。`bvideo` 是 `bilibili` 的别名，填写视频网址中从 `BV` 开始的完整编号，去掉问号和后面的参数。要并排展示，可以把多行视频放进同一个 `videos` 容器。窄屏会自动改成单列。

滚动到视频附近时，浏览器会自动加载平台播放器，读者点播放键才开始播放。右上角的 ↗ 用于前往原站，适合平台限制嵌入或当前网络打不开播放器的情况。加密文章解锁后才会插入播放器。

自动加载会向 B 站发出网络请求。其他平台，或需要读者主动访问时，用普通的 Markdown 链接分享即可。把下面的示例地址换成原视频网址。

```markdown
[在原站观看视频](https://example.com/video)
```

说说封面配置见 [说说](../pages/moments.md)。
