# 文章页

打开[配置面板](../configuration/panel.md)的「文章阅读」，或修改 `src/data/article.ts` 中的 `articleConfig`。新站默认关闭侧栏的推荐阅读与最近更新，开启方式见[自定义侧栏](../customization/sidebar.md)。

## 让目录出现在文章开头

正文使用 `##` 或 `###` 标题时，目录在桌面端排在侧栏第一位，随阅读保持可见。窄屏上排在正文前。点目录标题可以收起和展开，目录较长时可在其中单独滚动。手机上点章节名会直接定位到标题，顶部留出导航栏的空间。

如果没有目录，请检查全站 `toc` 和单篇文章的 `toc`、`aside`。`tocDepth: 2` 只收录二级标题，`tocDepth: 3` 同时收录三级标题。加密文章不展示目录。

面板把文章设置分成头图、作者与推荐、目录与阅读工具、延伸阅读、过时提醒与版权。专注阅读入口在文章信息卡中。关闭该卡片后，专注阅读的设置仍会保留。404 页的推荐标题和数量[单独设置](404.md)。

## 调整作者卡片

运行 `npm run config`，使用 pnpm 时运行 `pnpm run config`。进入“文章阅读”，用“侧栏作者卡”单独控制卡片是否展示。显示时，桌面端在文章右侧，手机端在正文后方。

- 在“站点与作者”改头像、昵称、作者座右铭和个人简介。座右铭适合一句短话，留空时显示站点副标题。头像留空时使用名字首字。
- 在“导航与社交”拖动社交链接。卡片展示前三个可见入口，其余仍可在首页和关于页找到。关闭某个站内页面后，指向这个页面的入口会自动隐藏。
- 在“页面管理”关闭关于页后，卡片里的“关于我”入口会一起消失。想让某一篇文章隐藏整个侧栏，可以在文章头部设置 `aside: false`。

## 完整配置

```ts {14-15}
export const articleConfig = {
  meta: { date: true, readingTime: true, wordCount: true, category: true },
  toc: true,       // 二、三级标题目录
  focusMode: true, // 专注阅读，Esc 退出
  prevNext: true,
  related: { enable: true, limit: 3 }, // 按标签和分类推荐
  code: { maxHeight: 480 },           // px，0 不限制高度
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

以下字段填入文章头部，其他字段见 [新建文章](../writing/create.md)。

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

## 显示效果

推荐按数组顺序展示，跳过本篇、重复项、草稿、隐藏文章、外链卡片和不存在的 slug。最近更新按 `updated ?? date` 倒序，并排除本篇和已推荐文章。更多写法见 [自定义侧栏](../customization/sidebar.md)。

过时提醒中的 `{date}` 替换为最后更新日期，`{days}` 替换为距今天数。未填写 `updated` 时使用 `date`。微信分享生成二维码，页面也提供复制链接及浏览器支持的系统分享。

## 注意事项

- `featured` 和 `sidebarPosts` 填文章实际地址中 `/posts/` 后的部分，使用 `slug` 或 `abbrlink` 时填写转换后的值。
- 系列导航需开启 [系列页](series.md)，关闭侧栏后显示在正文下方。
- 收款码换成自己的图片。加密提示只调整文案，加密方式见 [文章可见性](../writing/visibility.md)。

查看 [文章页示例](/posts/writing/)。
