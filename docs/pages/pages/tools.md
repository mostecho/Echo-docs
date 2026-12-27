# 工具页

工具页按分组展示你收藏的站点。新站默认关闭，在 `src/data/tools.ts` 中将 `toolsConfig.enable` 改为 `true` 后，访问 `/tools/` 查看效果。

## 完整配置

修改已有的对象和数组，保留文件顶部的导入和类型定义。

```ts {14-19}
export const toolsConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '工具',
  description: '常用站点。',
  icon: 'wrench' as IconKey,
};

export const TOOLS: ToolGroup[] = [
  {
    title: '开发',
    desc: '查资料时常用。', // 可省略
    items: [
      {
        name: 'MDN',
        url: 'https://developer.mozilla.org/zh-CN/',
        desc: 'Web 开发文档', // 可省略
        avatar: '',         // 图片地址，可省略，空值显示首字
      },
    ],
  },
];
```

复制 `items` 内的对象添加站点，复制整个分组添加分类。`TOOLS: []` 清空列表。查看 [工具页](/tools/)。
