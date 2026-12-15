# 内容组件

组件可直接写进 `.md` 或 `.mdx` 正文。

## 指令格式

```markdown
:label[行内文字]{type="tip"}

::button[独立按钮]{href="/posts/features/"}

:::note[容器标题]
容器内可写 **Markdown**。
:::
```

行内使用一个冒号，独立组件使用两个，容器使用三个。容器前后留空行，嵌套时外层比内层多一个冒号。

## 提示

```markdown
:::tip[建议]
先在本地预览，再发布。
:::

:::note[自定义提示]{type="warning"}
修改地址前，检查已有文章链接。
:::
```

`note / tip / info / warning / danger` 对应五种样式。`type` 可覆盖颜色，`subnote` 也支持相同类型。

## 折叠

```markdown
:::fold[点击查看命令]
`npm run dev`
:::

:::fold[默认展开]{open}
这里的内容初始可见。
:::
```

`hideblock / hidetoggle / spoiler-block` 为折叠容器别名。`open` 默认展开，`open="false"` 默认折叠。

## 标签页

```markdown
::::tabs[安装与预览]

:::tab[安装]
`npm ci`
:::

:::tab[预览]
`npm run dev`
:::

::::
```

`tabs` 内每个 `tab` 生成一个标签，支持鼠标、方向键、Home 和 End 切换。每组内部标题建议唯一。

查看 [提示与交互演示](/posts/blocks-demo/)。
