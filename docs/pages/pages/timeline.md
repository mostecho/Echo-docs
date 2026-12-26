# 时间轴

0.1.4 起新建的空白博客默认关闭这一页。填好内容后，在 `src/data/timeline.ts` 中将 `timelineConfig.enable` 改为 `true`，再检查导航与页面。

访问 `/timeline/`，按日期倒序展示记录。

## 完整配置

修改 `src/data/timeline.ts` 中的同名对象和数组，保留文件已有的导入和类型定义。

```ts {9-11}
export const timelineConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '时间轴',
  description: '值得记住的节点。',
  icon: 'flag' as IconKey,
};

export const TIMELINE: TimelineEvent[] = [
  { date: '2026-12-16', title: '发布博客', desc: '写下第一篇。', tag: '写作' },
  { date: '2026-11', title: '开始准备' }, // desc 和 tag 可省略
  { date: '2025', title: '开始记录' },
];
```

`date` 支持 `YYYY`、`YYYY-MM`、`YYYY-MM-DD`，无法识别的日期归入“其他日期”。`TIMELINE: []` 清空记录。查看 [时间轴](/timeline/)。

## 时间轴和关于页怎样分工

每篇公开文章都会按日期进入[归档](archive.md)。只想记录换域名、开通图库、第一次远行这类节点时，把它们加入 `TIMELINE` 即可，不需要专门建一篇文章。

如果想挑三件事放在个人介绍旁边，并附上相关文章，可以在[关于页](about.md)添加经历。关于页使用手动排序，时间轴使用日期排序，两处互不影响。
