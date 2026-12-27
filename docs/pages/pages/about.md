# 关于页

新站的关于页已开启。先写简介，再挑选想展示的卡片。示例里的封面对应 `public/images/` 下的文件，没有素材时可以先留空图片和作品列表。

修改 `src/data/about.ts` 中的同名对象，保留文件已有的导入和类型定义。

## 用面板整理经历

在博客目录运行 `npm run config` 或 `pnpm run config`。打开「页面管理 → 关于页」，填写“经历标题”，然后在“经历与手记”里添加条目。保存后另开终端运行 `npm run dev` 或 `pnpm dev`，在 `/about/` 查看效果。

### 画一条生涯时间轴

想做出[关于页](/about/)里的横向色条，先录入前两行，再加短期经历。表格里的学校和工作是示例，请换成自己的信息。

| 时间 | 标题 | 时间轴位置 | 说明 |
| --- | --- | --- | --- |
| 2016 – 2020 | 设计学院 | 主轴 | 视觉传达设计 |
| 2020 – 至今 | 独立开发 | 主轴 | 前端开发与写作 |
| 2018.02 – 2018.08 | 摄影社 | 主轴下方 | 可留空 |
| 2019.02 – 2019.08 | 设计实习 | 主轴上方 | 可留空 |
| 2025.09 – 至今 | Echo | 主轴上方 | 可留空 |

- **时间**可以用年份或年月。例如 `2016 - 2020`、`2020.09 - 至今`。主轴至少有一段完整的起止时间。上方或下方也可以只填一个年月，显示为短标记。
- **位置**默认是主轴。主轴的标题和说明会出现在图例里。不同位置的时间可以重叠，同一行的两段经历可以首尾相接。长度按月份计算，“至今”按构建当月计算。
- **标题**尽量用短名称。图标可以留空，第一段主轴默认用学士帽。想让读者点开某段经历，请填写已发布文章的路径或完整网址。
- **手机预览**时，内容太多可以在卡片内横向滑动。若看到的是竖排列表，请检查是否有遗漏的结束日期、反向日期或同一行相互重叠的时间。

### 只写几条手记

把时间写成“去年夏天”或只在主轴填写 `2026.12`，页面会按填写顺序显示整组列表。拖动手柄或点击上下箭头就能排序。标题留空时显示“我的经历”。移除全部条目可隐藏这一块，关联文章会保留。

### 旧站升级

0.1.14 沿用 `experienceTitle` 和 `experiences`。原有列表可以继续使用。若想用上下两行，升级主题后打开 `src/data/about.ts`，在文件顶部加入下面的类型导入，再在已有的 `AboutConfig` 接口中更新经历字段。已有同名字段只改一次。

```ts
import type { Experience } from '../lib/career';
```

```ts
experienceTitle?: string;
experiences?: Experience[];
```

如果面板里仍显示只读，请检查下方 `aboutConfig` 对象里是否写了 `experienceTitle: ''` 和 `experiences: []`。已有内容请保留，面板无法直接修改由函数生成的列表。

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

  experienceTitle: '无限进步',
  experiences: [
    { period: '2016 - 2020', title: '设计学院', detail: '视觉传达设计' },
    { period: '2020 - 至今', title: '独立开发', detail: '前端开发与写作' },
    { period: '2018.02 - 2018.08', title: '摄影社', icon: 'images', track: 'below' },
    { period: '2019.02 - 2019.08', title: '设计实习', icon: 'palette', track: 'above' },
    { period: '2025.09 - 至今', title: 'Echo', icon: 'code', track: 'above' },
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
