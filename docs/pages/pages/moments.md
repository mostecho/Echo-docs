# 说说页

新站的说说目录为空。可以从一条纯文字记录开始，等图片放进 `public/images/` 后再填 `images`。`link` 要指向已经发布的文章。

## 页面设置

修改 `src/data/moments.ts` 中的同名对象，保留文件已有的导入。

```ts {7,13}
export const momentsConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '说说',
  description: '日常记录。',
  icon: 'sparkles' as IconKey,
  // 1 / 2 / 3，窄屏自动减少
  columns: 3 as 1 | 2 | 3,
  replies: {
    enable: true, // 需要接入 Twikoo
    count: true,  // 显示每条回复数
  },
  music: {
    api: env('PUBLIC_METING_API', 'https://api.injahow.cn/meting/?server=netease&type=song&id=:id'),
    // 使用自有 Meting 兼容接口时保留 :id，占位符替换为单曲 ID
  },
};
```

## 新建一条说说

创建 `src/content/moments/hello.md`。

```markdown
---
date: 2026-12-16
mood: 晴
location: 书桌前
# images: [/images/coast.webp, /images/night.webp]  # 放好图片后去掉行首的 #
# link: /posts/hello/  # 文章发布后再添加
comment: true
---
今天整理了第一篇文章，也给博客加上了相册。
```

`date` 必填，其余均可省略。正文支持 Markdown。首页可展示最新说说，单条 `comment: false` 关闭回复。

说说页正文也支持[文章里的外挂标签](../widgets/cards.md#行内组件)。例如把下面的一行放在第二条 `---` 之后，在 `/moments/` 页面查看。首页摘要只保留文字。

```markdown
:label[清晨]{type="tip"} 05:10 到达码头，刚好赶上 :bubble[蓝调时刻]{text="日出前或日落后，天空呈蓝色的一小段时间"}。
```

## 视频封面

```yaml {2-3}
date: 2026-12-16
bilibili: BV14m421u7RQ # 填完整的 BV 号
# poster: /images/video-cover.webp # 可选，播放器加载前的占位图
```

靠近这条说说时，浏览器会自动加载 B 站播放器。点击播放键才会开始播放。构建时无需连接 B 站获取封面。可选的 `poster` 在加载时占位，播放器内的封面由平台决定。

正文也支持 [B 站视频标签](../widgets/media.md#平台视频)。同一视频在配置和正文中选一处填写，避免出现两个播放器。其他平台请在正文里使用普通链接。

## 网易云单曲

```yaml
date: 2026-12-16
music: https://music.163.com/#/song?id=1901371647
# 填单曲页面地址，播放时由 Meting 兼容接口解析
```

## 自有音频

```yaml
date: 2026-12-16
music:
  name: 我的录音
  artist: Echo
  url: /audio/note.mp3       # 对应 public/audio/note.mp3
  cover: /images/vinyl.webp    # 可省略
```

回复需同时开启全局 Twikoo、`replies.enable` 和单条 `comment`。日期显示采用 UTC，含时区的时间可能跨日，详见 [注意事项](../help/notes.md)。

效果见 [说说](/moments/)。
