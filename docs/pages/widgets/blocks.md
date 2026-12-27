# 内容组件

在 Markdown 或 MDX 中直接使用冒号指令，无需额外导入组件。

| 文章里想要的效果 | 选择的写法 |
| --- | --- |
| 一句强调、按键、勾选或隐藏文字 | [行内组件](cards.md#行内组件) |
| 提醒读者、折叠答案、切换不同方案 | 本页的 `note`、`fold`、`tabs` |
| 仓库、相关文章、对话与时间线 | [卡片组件](cards.md) |
| 图片、相册、录音、本地或平台视频 | [媒体组件](media.md) |
| 数学公式、流程图、统计图和乐谱 | [公式与图表](charts.md) |

查看效果　[提示和折叠](/posts/components/#提示与折叠) · [标签页切换](/posts/components/#标签页)

## 指令格式

```markdown
:label[行内文字]{type="tip"}

::button[返回首页]{href="/"}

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

## 同时展示效果和源码

把实际效果放在前面。下面再用 `fold` 包住一个 Markdown 代码块，读者就能展开复制。折叠容器的冒号要多于示例里最长的一行结束符。比如示例内有 `::::tabs`，外层就用五个冒号。展示含三个反引号的代码时，包住它的代码块要用四个反引号。

````markdown
:::tip[出发]
带上相机。
:::

:::::fold[查看写法]

```markdown
:::tip[出发]
带上相机。
:::
```

:::::
````

如果后半篇正文意外变成了代码，先检查容器结束符的数量，再检查反引号是否成对。只想输入冒号指令本身时，把它放进行内代码或代码块。

## 自定义样式

在 `src/styles/custom.css` 中按 `data-tone` 指定提示框样式。

```css
.prose-blog .aw-note[data-tone="tip"] {
  border-inline-start-width: 5px;
}
```
