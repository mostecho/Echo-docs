# 公式与图表

## 数学公式

```markdown
行内公式 $E = mc^2$。

$$
y = A\sin(x)
$$
```

数学公式通过 KaTeX 渲染。

## Mermaid 流程图

````markdown
```mermaid 发布流程
flowchart LR
  A[编写] --> B[预览] --> C[发布]
```
````

代码语言使用 `mermaid`，后面的文字作为标题。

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

`score` 是 `abc` 的别名。流程图、图表、乐谱在点击按钮后按需加载渲染器，保留源码，失败时可重试。

查看 [公式与图表演示](/posts/charts-demo/)。
