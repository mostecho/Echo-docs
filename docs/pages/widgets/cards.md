# 卡片组件

## 链接与仓库

```markdown
::button[查看演示]{href="/posts/features/"}
::link[功能演示]{href="/posts/features/" desc="查看写法和效果"}
::github[Astro]{repo="withastro/astro" desc="静态站点框架"}
::gitlab[示例项目]{repo="group/project"}
::gitee[示例项目]{repo="team/project"}
::gitea[自建仓库]{repo="team/project" host="https://forge.example.com"}
```

`btn` 是 `button` 别名，`link-card` 和独立 `card` 可作链接卡片。地址也可写 `url`。通用仓库写法如下。

```markdown
::repo[项目]{provider="github" repo="withastro/astro"}
```

## 内容卡片与分组

```markdown
:::card[一张内容卡片]
这里可以放介绍、图片或清单。
:::

:::series[相关阅读]
[写作示例](/posts/markdown-demo/)
:::

:::friends[推荐站点]
[Astro](https://astro.build/)
:::
```

`series` 和 `friends` 容器呈现手动内容，自动文章系列由 Front Matter 的 `series` 字段生成。

## 时间线

```markdown
::::timeline[建站过程]

:::timenode[2026-12 开始写作]
发布第一篇文章。
:::

:::timenode[2026-12 整理页面]
加上关于页和图库。
:::

::::
```

## 行内组件

```markdown
:checkbox[完成配置]{checked}
:checkbox[继续写作]

按 :kbd[Ctrl] + :kbd[K] 搜索。
:label[已完成]{type="tip"}
:span[重点文字]{type="warning"}
:bubble[悬停解释]{text="这里填写解释"}
:spoiler[点击或按 Enter 揭示]
:typeit[一段带光标的文字]

:::p{align="center" type="info"}
居中显示的一段内容。
:::
```

`keyboard` 是 `kbd` 别名，`hideinline` 是 `spoiler` 别名。`type` 支持五种提示色，`align` 支持 `start / center / end`。`typeit` 使用 CSS 逐字展示。

查看 [媒体与卡片演示](/posts/media-demo/)。
