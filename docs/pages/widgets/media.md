# 媒体组件

## 图片与图组

```markdown
::img[海岸]{src="/demo/coast.webp" alt="海岸线" caption="傍晚的海边"}

:::gallery[一组照片]

![海岸](/demo/coast.webp)
![夜色](/demo/night.webp)

:::
```

`gallery` 使用图组布局，`gallery-group` 可用于分组容器。普通图片支持灯箱，行内图片使用以下写法。

```markdown
这是一枚行内图片 :inline-img[头像]{src="/demo/avatar.webp"}。
```

`inlineimg / inline_img` 是别名。

## 本地音视频

文件放入 `public/media/`。

```markdown
::audio[我的录音]{src="/media/note.mp3"}

::video[演示录像]{src="/media/demo.mp4" poster="/demo/coast.webp"}
```

显示原生播放控件，媒体采用 `preload="none"`，还提供直接打开文件的链接。

## 平台视频

```markdown
::bilibili[示例视频]{id="BV1GJ411x7h7"}
::youtube[示例视频]{id="dQw4w9WgXcQ"}

:::videos[视频分组]

::bvideo[另一个入口]{id="BV1GJ411x7h7"}

:::
```

点击后加载播放器，原站链接始终保留。B 站填写完整 BV 号，YouTube 填 11 位视频 ID。文章内平台视频显示标题和加载按钮，说说的 `bilibili` 字段会自动获取封面。

查看 [媒体与卡片演示](/posts/media-demo/)，说说封面配置见 [说说](../pages/moments.md)。
