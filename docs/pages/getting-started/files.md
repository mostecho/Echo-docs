# 目录结构

## 常用目录

```text
src/config.ts             # 站点、作者、导航、外观和服务
src/data/home.ts          # 首页卡片、轮播和分页
src/data/article.ts       # 文章侧栏、版权、分享和打赏
src/data/about.ts         # 关于页、人格卡和经历
src/data/                 # 其他同名页面配置
src/content/posts/        # Markdown / MDX 文章，可建子目录
src/content/moments/      # 说说，每条一个 Markdown 文件
src/pages/                # 页面路由
src/views/                # 首页、关于页等页面的内容
src/components/           # 组件
src/styles/custom.css     # 自定义样式
public/                   # 原样发布的文件
assets/gallery-originals/ # 图库原图
.env                      # 本机变量，从 .env.example 复制
```

## 修改字段

下面表示修改原有 `authorConfig` 对象内的字段，保留省略的其他字段。

```ts {2-3}
// src/config.ts → authorConfig
name: 'Echo',
bio: '记录学习和生活。',
avatar: '/avatar.webp', // 对应 public/avatar.webp
```

`ts` 片段填入对应 TypeScript 对象，`yaml` 填入文章头部，`dotenv` 填入 `.env` 或部署平台环境变量。

## 路径对应关系

```text
public/demo/coast.webp → /demo/coast.webp
src/content/posts/writing.md → /posts/writing/
src/views/About.astro → /about/（由 src/pages/[page].astro 渲染）
```

上面是 `Echo-demo` 的文件。可以打开 [写作示例](/posts/writing/) 或 [关于页](/about/) 对照。站内路径从 `/` 开始。部署子目录时，配置路径和正文常规链接自动添加前缀。自定义代码的处理见 [自定义页面](../customization/styles.md)。
