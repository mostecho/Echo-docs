# 关于页

新站的关于页已开启。先写简介，再挑选想展示的卡片。示例里的封面对应 `public/images/` 下的文件，没有素材时可以先留空图片和作品列表。

修改 `src/data/about.ts` 中的同名对象，保留文件已有的导入和类型定义。

## 用面板整理经历

在博客目录运行 `npm run config`。打开「页面管理 → 关于页」，先写一行简介，再在“经历与手记”里添加一条。另开终端运行 `npm run dev`，在浏览器访问 `/about/` 检查结果。

| 想做什么 | 怎么填写 |
| --- | --- |
| 改成读书记录、旅行手记或项目记录 | 修改“经历标题”。留空时显示“我的经历” |
| 只记一件事 | 填写时间和标题，时间可以写“去年夏天”或“2026.12” |
| 点标题阅读文章 | 可选链接填 `/posts/hello/`，先确认该文章已经发布。留空则只显示文字 |
| 最近的内容排在前面 | 按住手柄拖动，或使用上下箭头。页面沿用填写顺序 |
| 隐藏整块内容 | 移除所有条目并保存。不会删除关联的文章 |

点击“检查并保存”，核对排序、图标和链接。保存结果在 `src/data/about.ts`。从旧版升级时，若新增字段显示只读，请对照下面的类型和字段补齐。原有 `period`、`title`、`detail` 三个字段仍可用。

```ts
// 旧版仅在 AboutConfig 接口里补充缺少的声明，已有同名字段直接修改
experienceTitle?: string;
experiences?: { period: string; title: string; detail?: string; href?: string; icon?: IconKey }[];
```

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
      cover: '/images/coast.webp',
      href: '/gallery/',
      wide: true, // 宽卡片，其余字段除 title 均可省略
    },
    { title: '正在学习 Astro', label: '近况', icon: 'code' },
  ],

  experienceTitle: '沿途手记',
  experiences: [
    { period: '2026.12', title: '建立博客', detail: '写下第一篇文章。', icon: 'book' },
    { period: '2026.11', title: '整理照片', icon: 'images' },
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
