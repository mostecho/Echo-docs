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

## 第一次启用

1. 按[评论接入步骤](../services/comments.md)填写 Twikoo 服务地址，在一篇允许评论的公开文章上确认评论区域能加载。
2. 在配置面板的「页面管理」打开留言板，保存后访问 `/guestbook/`。若用环境变量接入服务，修改变量后需重启开发服务。
3. 点“写留言”，确认表单可以打开，再用关闭按钮返回。没有留言时会看到空状态。

留言板和文章评论共用服务，展示位置不同。只想保留文章评论时，关闭留言板页面即可，无需删除评论服务地址。若本机能显示、上线后无法加载，检查部署变量和评论服务允许访问的站点地址。
