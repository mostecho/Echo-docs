# 文章页

`src/data/article.ts` 中的 `articleConfig` 控制文章布局、阅读工具和文末内容。面板入口为「文章阅读」。

## 目录与阅读

| 字段 | 默认行为 |
| --- | --- |
| `toc` | 生成目录，桌面位于侧栏顶部，窄屏位于正文前 |
| `sidebar.tocDepth` | `3` 收录二、三级标题，`2` 只收录二级标题 |
| `focusMode` | 专注阅读入口位于文章信息卡，依赖 `sidebar.info` |
| `code.maxHeight` | 代码块高度上限，单位 px，`0` 不限制 |

加密文章不显示目录。单篇 `toc: false` 隐藏目录，`aside: false` 隐藏整个侧栏。

## 调整作者卡片

`sidebar.author` 默认开启。头像、昵称和简介来自[作者资料](../configuration/site.md#作者资料)，座右铭留空时使用副标题。社交链接按顺序显示前三个可见入口。关闭关于页时隐藏对应入口。

## 完整配置

```ts {14-15}
export const articleConfig = {
  meta: { date: true, readingTime: true, wordCount: true, category: true },
  toc: true,       // 二、三级标题目录
  focusMode: true, // 专注阅读，Esc 退出
  prevNext: true,
  related: { enable: true, limit: 3 }, // 按标签和分类推荐
  code: { maxHeight: 0 },           // px，0 不限制高度
  expire: {
    days: 365, // 距最后更新超过此天数显示提醒，0 关闭
    text: '最后更新于 {date}，距今 {days} 天，请留意内容时效。',
  },

  sidebar: {
    author: true,
    info: true,
    featuredTitle: '推荐阅读',
    featured: [] as string[], // 如 ['hello']，填 /posts/ 后面的 slug
    recentTitle: '最近更新',
    tocDepth: 3 as 2 | 3, // 2 只显示二级标题
    recentLimit: 0,       // 改为正数开启最近更新
  },

  copyright: {
    enable: true,
    license: 'CC BY-NC-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans',
  },
  share: {
    enable: true,
    platforms: ['wechat', 'qq', 'weibo', 'x', 'telegram', 'whatsapp', 'facebook', 'linkedin', 'email'],
  },

  reward: {
    enable: false,
    title: '感谢支持',
    desc: '谢谢你读到这里。',
    list: [
      { name: '微信', qrcode: '/reward/wechat.png' }, // public/reward/wechat.png
    ],
  },
  encrypted: {
    title: '这篇文章已加密',
    placeholder: '输入密码',
    button: '解锁',
    wrong: '密码不正确，请重试',
  },
};
```

## 单篇设置

以下字段填入文章头部，其他字段见 [文章字段](../writing/create.md)。

```yaml
---
title: 我的文章
date: 2026-12-16
sidebarPosts: [image-pipeline, publish] # 覆盖全站推荐
# sidebarPosts: []                     # 隐藏本篇推荐阅读
aside: true                            # false 隐藏整个侧栏
toc: true                              # false 关闭本篇目录
copyright: true # false 关闭本篇版权声明
series: 建站笔记 # 同名文章归为同一系列
seriesOrder: 1  # 数字越小越靠前
---
```

## 推荐与分享

推荐按数组顺序展示，跳过本篇、重复项、草稿、隐藏文章、外链卡片和不存在的 slug。最近更新按 `updated ?? date` 倒序，并排除本篇和已推荐文章。更多写法见 [自定义侧栏](../customization/sidebar.md)。

过时提醒中的 `{date}` 替换为最后更新日期，`{days}` 替换为距今天数。未填写 `updated` 时使用 `date`。微信分享生成二维码，页面也提供复制链接及浏览器支持的系统分享。

## 注意事项

- `featured` 和 `sidebarPosts` 填文章实际地址中 `/posts/` 后的部分，使用 `slug` 或 `abbrlink` 时填写转换后的值。
- 系列导航需开启 [系列页](series.md)，关闭侧栏后显示在正文下方。
- 收款码换成自己的图片。加密提示只调整文案，加密方式见 [文章可见性](../writing/visibility.md)。

查看 [文章页示例](/posts/writing/)。
