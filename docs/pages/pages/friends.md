# 友链页

`/friends/` 默认关闭。按分组展示友链，支持交换友链说明。配置文件为 `src/data/friends.ts`。

## 完整配置

```ts
export const friendsConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '友链',
  description: '常去逛的站点。',
  icon: 'link' as IconKey,
  shuffle: false, // true 每次构建随机排列
  apply: {
    enable: true,
    title: '交换友链',
    text: '欢迎留下站点名称、网址、简介和头像。',
  },
  comment: true, // 需要全局 Twikoo 可用
};

export const FRIENDS: Friend[] = [
  {
    name: 'Astro',
    desc: '静态站点框架',
    url: 'https://astro.build/',
    avatar: '',       // 可省略，空值显示名字首字
    group: '开源社区', // 同组排在一起，省略归入“友链”
  },
];
```

## 显示效果

同名 `group` 归为一组，`apply` 显示交换友链说明和本站信息。`shuffle` 在构建时随机排列，重新部署后顺序才会变化。

评论需接入 [Twikoo](../services/comments.md)，单独的留言页面见 [留言板](guestbook.md)。

查看 [友链](/friends/)。
