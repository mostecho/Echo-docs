# 时间轴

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
