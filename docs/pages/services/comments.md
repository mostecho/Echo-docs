# 评论

文章、说说、关于页、友链和留言板共用 Twikoo 配置。先准备可访问的 Twikoo 后端，再填写它提供的环境 ID 或服务地址。

## 连接服务

```dotenv
# .env，修改后重启开发服务器
PUBLIC_COMMENT_PROVIDER=twikoo
PUBLIC_TWIKOO_ENV_ID=https://your-twikoo.netlify.app/.netlify/functions/twikoo
# 腾讯云环境需要时填写地域
PUBLIC_TWIKOO_REGION=
```

```ts
// src/config.ts → commentConfig
...commentSettings(env), // 保留，读取环境配置
lazy: true,              // 靠近评论区时加载
```

关闭全站评论时设置 `PUBLIC_COMMENT_PROVIDER=none`。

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
