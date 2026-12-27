# 时间轴

`/timeline/` 默认关闭。按时间倒序展示站点记录。配置文件为 `src/data/timeline.ts`。

## 完整配置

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

站点时间轴按日期排序，[关于页](about.md)的经历与手记单独配置。
