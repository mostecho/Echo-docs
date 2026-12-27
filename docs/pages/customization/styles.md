# 自定义样式

个人样式放在 `src/styles/custom.css`，升级时会保留。以下示例只改正文链接和自建页面。

## 调整正文链接

在 `src/styles/custom.css` 添加规则，该文件已经全局引入。

```css
/* 调整正文链接，使用主题变量以适配明暗 */
.prose-blog a {
  text-underline-offset: 0.25em;
}

/* 自定义页面专用类 */
.my-page-intro {
  max-width: 42rem;
  line-height: 1.9;
}
```

优先通过 [外观配置](../configuration/appearance.md) 调整字体和主色。更新主题前备份 `custom.css` 及修改过的配置文件。

## 新增页面

创建 `src/pages/reading.astro`，访问 `/reading/`。

```astro
---
import Base from '../layouts/Base.astro';
import { sitePath } from '../lib/paths';
---
<Base title="阅读清单" description="最近在读的书">
  <section class="glass p-7">
    <h1 class="text-2xl font-semibold">阅读清单</h1>
    <p class="my-page-intro mt-4">在这里记录阅读进度。</p>
    <a href={sitePath('/posts/writing/')}>查看文章示例</a>
  </section>
</Base>
```

再在 `navConfig.menu` 添加入口。

```ts
{ label: '阅读', href: '/reading/', icon: 'book' },
```

## 部署路径

```ts
import { sitePath } from '../lib/paths';

const image = sitePath('/images/cover.webp');
// 根域名部署 → /images/cover.webp
// SITE_URL=https://your-name.github.io/echo/ → /echo/images/cover.webp
```

Markdown 常规链接、图片和 MDX 字面量属性会自动加前缀。自定义 Astro、JavaScript 表达式需调用 `sitePath`。CSS `url()` 手动填写实际前缀，避免把仓库名重复写入自动处理的路径。
