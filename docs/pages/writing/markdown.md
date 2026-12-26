# Markdown 与 MDX

先按[新建文章](create.md)准备一个 Markdown 文件。示例中的站内链接和图片需要替换成自己的内容。想直接试用折叠、标签页和图表，可以打开[外挂标签实演](/posts/components/)。

## Markdown 基础

```markdown
## 二级标题
### 三级标题
普通段落之间留一个空行。

**加粗**、*斜体*、~~删除线~~、`行内代码`

> 引用内容

- 无序列表
- 另一项

1. 第一步
2. 第二步

- [x] 已完成
- [ ] 待完成

[站内文章](/posts/writing/)
![图片说明](/images/coast.webp)

| 字段 | 含义 |
| --- | --- |
| title | 文章标题 |
```

二、三级标题生成文章目录。`public/images/coast.webp` 对应正文中的 `/images/coast.webp`，点击图片可打开灯箱。

## 代码块

代码块以三个反引号开始，紧跟语言名，再用三个反引号结束。

````markdown
```ts
const message: string = 'Hello Echo';
console.log(message);
```
````

支持语法高亮和复制。文章代码高度在 `articleConfig.code.maxHeight` 设置。

## MDX 组件

将文件后缀改为 `.mdx`，在 Front Matter 后导入组件。以下相对路径适用于 `src/content/posts/` 根目录文章。

```mdx
import Callout from '../../components/Callout.astro';

<Callout type="tip">
  <p>这个区域由 Astro 组件渲染。</p>
</Callout>
```

`Callout` 的 `type` 支持 `tip / warn / note`。子目录中的文章需调整 `../` 层级。MDX 会解释 `{...}` 和标签，展示配置源码时放入代码块。

字面量的 `href / src / poster` 自动适配部署前缀，JavaScript 表达式路径使用 `sitePath()`，详见 [自定义页面](../customization/styles.md)。
