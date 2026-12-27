# 注意事项

发布前先检查日期、文件路径和公开范围。遇到具体报错时，可以在[常见问题](troubleshooting.md)中按报错内容查找。

## 环境变量与默认值

```ts
title: env('PUBLIC_BLOG_TITLE', 'Echo'),
// 环境变量存在时使用变量值，否则使用 Echo
```

修改 `.env` 后重启开发服务器。线上静态页面需要重新构建发布。`PUBLIC_` 变量可进入浏览器输出，只填写公开参数。自定义变量必须被代码读取，并在 GitHub Actions 中显式传入。

## 日期与时区

```yaml
date: 2026-12-16
# 推荐只填日期

# 需要时刻时，明确写时区
# date: 2026-12-16T00:30:00+08:00
# 当前主题按 UTC 显示，这个例子会显示 2026-12-15
```

文章和说说显示日期使用 UTC。更改全站显示时区需要同步修改 `src/lib/format.ts` 及相关时间处理。

## 文件大小写和部署前缀

```text
public/images/Cover.webp → /images/Cover.webp
# 大小写必须一致，线上 Linux 严格区分
# 配置和正文常规路径从 / 开始，仓库前缀由主题添加
```

自定义 Astro / JavaScript 使用 `sitePath`，CSS 的 `url()` 使用实际部署路径，详见 [自定义页面](../customization/styles.md)。

## 公开文件与加密

`public/` 内容原样公开，附件拥有独立地址。加密仅处理文章渲染后的正文，公开源码仓库仍可看到原文和密码。`hidden` 页面会生成并可通过链接访问。

## 构建和跨平台安装

```bash
npm ci
# 在当前系统重新安装依赖

npm run verify
```

pnpm 站点在新系统依次运行 `pnpm install --frozen-lockfile` 和 `pnpm run verify`。不要跨系统复制 `node_modules/`。

图库原图需运行 `node scripts/optimize-images.mjs` 更新衍生图和清单。图片说明可编辑，脚本生成字段需保留。

## 服务与数据

静态托管提供页面，评论存放于 Twikoo，网易云音乐依赖 Meting 接口，Algolia 内容需单独同步。迁移前备份配置、内容和外部服务数据。
