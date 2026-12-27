# 公式与图表

将代码块直接放进 Markdown 或 MDX 正文。公式和流程图随网页一起生成，统计图和乐谱在滚动到附近时自动绘制。

放在折叠区或标签页里的统计图和乐谱，会等到所在区域展开、接近屏幕时再绘制。加密文章的图和源码都在正文里，解锁后才能看到。

查看效果　[公式、Mermaid、Chart.js 和 ABC 乐谱](/posts/components/#图表与乐谱)

## 数学公式

```markdown
行内公式 $E = mc^2$。

$$
y = A\sin(x)
$$
```

数学公式通过 KaTeX 渲染。单独成行的公式在上下各留一个空行。没有公式的文章会省去公式样式。

## Mermaid 流程图

````markdown
```mermaid 发布流程
flowchart LR
  A[编写] --> B[预览] --> C[发布]
```
````

代码块语言为 `mermaid`，其后可附标题。构建时生成内嵌 SVG，支持无脚本阅读和灯箱放大。

### 需要 ELK 的复杂流程图

分支密集的流程图可在代码块内指定 `layout: elk`。

````markdown
```mermaid 发布前检查
---
config:
  layout: elk
---
flowchart TD
  A[预览] --> B{检查通过}
  B -->|是| C[发布]
  B -->|否| D[修改]
  D --> A
```
````

ELK 在构建博客时运行，读者无需下载布局脚本。只有图形比较复杂、默认布局不合适时才需要它。

## Chart.js 图表

````markdown
```chart 阅读记录
{
  "type": "bar",
  "data": {
    "labels": ["周一", "周二", "周三"],
    "datasets": [
      { "label": "页数", "data": [12, 20, 16] }
    ]
  }
}
```
````

`chartjs` 也是可用语言名。配置必须是合法 JSON，去掉注释和尾逗号。`data.datasets` 至少包含一组数据。

```text
type 可选
bar / line / pie / doughnut / radar / polarArea / scatter / bubble
```

## ABC 乐谱

````markdown
```abc 四小节练习
X:1
T:Morning
M:4/4
L:1/4
K:C
C D E F|G A B c|c B A G|F E D C|
```
````

`score` 是 `abc` 的别名。乐谱只展示谱面，音频播放请使用[媒体组件](media.md)。

## 预览与排查

1. 执行 `npm run dev`，打开文章并滚动到图表附近。普通文章无需再添加显示按钮。若使用了折叠或标签页，先打开对应内容。
2. 若图表无法显示，先展开「查看源码」。检查 Mermaid 缩进、JSON 双引号及 ABC 的 `K:` 调号和音符。修改文章后重新构建。
3. 统计图或乐谱加载失败时，恢复网络后点「重试」。如果仍然失败，刷新页面。持续出现 404 时检查站点子路径和本次构建的 `_astro/` 目录是否一并发布。
4. 若流程图显示「未生成」，查看终端里对应标题的报错，修正语法后重新构建。禁用 JavaScript 时，统计图和乐谱仍可展开源码。加密正文需要启用 JavaScript 才能解锁。
