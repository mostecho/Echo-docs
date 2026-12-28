# 留言板

`/guestbook/` 默认关闭。启用后与文章共用 [Twikoo](../services/comments.md)，留言数据保存在评论服务中。未配置评论服务时，页面仅显示空状态，面板会提示缺少 Twikoo。

## 页面配置

```ts {3}
// src/data/guestbook.ts
export const guestbookConfig = {
  enable: true,
  title: '留言板',
  description: '欢迎留言。',
  icon: 'message' as IconKey,
};
```

关闭 `guestbookConfig.enable` 只移除留言板页面和对应菜单，文章评论不受影响。
