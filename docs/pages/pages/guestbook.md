# 留言板

访问 `/guestbook/`，展示读者留言。先按 [评论](../services/comments.md) 接入 Twikoo，再开启页面。

## 完整配置

修改 `src/data/guestbook.ts` 中的同名对象，保留文件已有的导入。

```ts {2}
export const guestbookConfig = {
  enable: true, // 默认 false，开启后生成页面和内建导航
  title: '留言板',
  description: '欢迎留言。',
  icon: 'message' as IconKey,
};
```

留言来自 Twikoo。读者在系统中开启减少动态效果时，留言以静态列表展示。
