# 关于页

修改 `src/data/about.ts` 中的同名对象，保留文件已有的导入和类型定义。

## 完整配置

```ts {12-17}
export const aboutConfig: AboutConfig = {
  enable: true,
  title: '关于',
  description: '认识一下。',
  icon: 'user',
  comment: false, // 开启前需接入 Twikoo
  intro: '',      // 空字符串使用 authorConfig.bio
  tags: ['学习中', '摄影', '阅读'],
  skills: ['Astro', 'TypeScript', 'HTML & CSS', 'Git', 'Node.js'],

  personality: {
    type: 'INFP', // 四字母类型，也接受 INFP-A，自动匹配名称、颜色、人物图和链接
    description: '喜欢观察和记录。',
    // name: '自定义名称',
    // image: '/images/personality.webp',
    // url: 'https://www.16personalities.com/',
  },
  // personality: null, // 隐藏人格卡

  cards: [
    {
      title: '周末的海岸',
      label: '最近在拍',
      text: '给日常留一张照片。',
      icon: 'images',
      cover: '/demo/coast.webp',
      href: '/gallery/',
      wide: true, // 宽卡片，其余字段除 title 均可省略
    },
    { title: '正在学习 Astro', label: '近况', icon: 'code' },
  ],

  experiences: [
    { period: '2026.12', title: '建立博客', detail: '写下第一篇文章。' },
  ],
  anime: [
    { name: '作品名称', cover: '/images/anime.webp', url: 'https://example.com/' },
  ],
  games: [
    { name: '游戏名称', note: '周末游玩', cover: '/images/game.webp' },
  ],
  milestone: {
    title: '建站纪念',
    start: '2026-01-01',
    end: '2036-01-01',
  },
  // milestone: null, // 隐藏进度卡

  story: `## 为什么写博客

  记录遇到的问题，以及解决它们的方法。

  - 学到的新知识
  - 做过的小作品
  `,
};
```

## 显示效果

技能自动匹配 Devicon 图标，`HTML & CSS` 显示两枚图标，无法识别的名称使用通用代码图标。人格卡按 `type` 自动匹配资料，填写 `name`、`image`、`url` 可覆盖对应项。卡片按数组顺序展示，纪念卡按起止日期显示进度。

## 注意事项

- `tags`、`skills`、`cards`、`experiences`、`anime`、`games` 填 `[]` 隐藏对应区域。
- `personality: null` 隐藏人格卡，`milestone: null` 隐藏纪念卡，`story: ''` 隐藏长文。
- `intro: ''` 使用 `authorConfig.bio`，`story` 支持常规 Markdown 和公式，多行文字保留两端反引号。
- 图片换成自己的路径，站内图片放入 `public/`。图标名称见 [导航](../configuration/navigation.md)，技能图标协议位于 `public/icons/devicon/LICENSE`。

查看 [关于页](/about/)，自定义内容见 [自定义侧栏](../customization/sidebar.md)。
