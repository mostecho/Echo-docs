# 目录结构

日常写作主要用三个目录。文章放在 `src/content/posts/`，图片放在 `public/`，各页面配置放在 `src/data/`。

## 常用目录

```text
echo-theme.json           # 主题升级清单，随版本提交，保留原样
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
src/lib/                  # 公共函数、图标和主题逻辑
src/scripts/              # 网页交互、评论与图表加载
scripts/                  # 构建、配置面板、升级与测试
src/styles/custom.css     # 自定义样式
public/                   # 原样发布的文件
assets/gallery-originals/ # 图库原图
.env                      # 本机变量，从 .env.example 复制
```

## 本地占用与部署

`node_modules/` 存放构建工具、类型声明和平台相关依赖，开发服务器还会在其中生成缓存。部署静态博客只需发布 `dist/`，不用上传 `node_modules/`。请提交 `package.json` 和对应的锁文件。npm 站点提交 `package-lock.json`，换设备后运行 `npm ci`。pnpm 站点提交 `pnpm-workspace.yaml` 与 `pnpm-lock.yaml`，换设备后运行 `pnpm install --frozen-lockfile`。

停止开发和预览服务后，可以用 `node src/lib/echo-cli.mjs clean` 清理缓存和构建目录。长时间不用某个站点时，可以先确认源码、配置和锁文件已保存，再移走整个 `node_modules/`，再次开发前按上面的命令恢复依赖。请勿手动删除其中的个别模块。

## 类型检查范围

从 0.1.9 起，主题的 `tsconfig.json` 只检查 `src/`、`scripts/`、`packages/`、`astro.config.mjs` 和 Astro 生成的类型。这样即使同步工具留下 `dist 2/` 一类旧目录，也不会把压缩脚本当成源码检查。若自行增加了源码目录，请将它加入 `include`。已有博客升级时会保留自己的 `tsconfig.json`，可以对照新版合并。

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

上面列举了 `Echo-demo` 中的文件。独立新站需要自行添加图片与文章。可以打开 [写作示例](/posts/writing/) 或 [关于页](/about/) 对照。站内路径从 `/` 开始。部署子目录时，配置路径和正文常规链接自动添加前缀。自定义代码的处理见 [自定义页面](../customization/styles.md)。
