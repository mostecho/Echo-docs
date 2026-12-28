# 评论

文章、说说、关于页、友链和留言板共用 Twikoo 配置。先准备可访问的 Twikoo 后端，再填写它提供的环境 ID 或服务地址。

## 连接服务

在「页面管理 → 评论服务」选择 Twikoo，填写公开环境 ID 或完整服务地址。腾讯云环境按需填写区域。配置保存在 `src/config.ts`。

```ts
export const commentDefaults = {
  provider: 'twikoo',
  envId: 'https://your-twikoo.netlify.app/.netlify/functions/twikoo',
  region: '',
};
```

`commentConfig.lazy` 默认开启，读者滚动到评论区附近时再加载。将 `provider` 设为 `none` 可关闭全站评论。部署时如设置了[环境变量](../configuration/environment.md)，对应变量优先。

## 页面开关

```yaml
# 文章 Front Matter
comment: true
# 兼容字段 comments 优先于 comment
```

```ts
// src/data/moments.ts → momentsConfig
replies: { enable: true, count: true },

// src/data/about.ts → aboutConfig
comment: true,

// src/data/friends.ts → friendsConfig
comment: true,

// src/data/guestbook.ts → guestbookConfig
enable: true,
```

这些片段分别放入对应对象。单条说说也支持 `comment: false`。

## 发布前检查

```bash
npm run doctor
```

正式站点和本地预览地址应在 Twikoo 后端的允许来源中配置。静态博客部署到 GitHub Pages 后，评论仍通过独立 Twikoo 服务存储。
