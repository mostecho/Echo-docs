# 卡片组件

在线试用　[行内标记](/posts/components/#行内标记) · [卡片与仓库](/posts/components/#卡片与仓库) · [时间线](/posts/components/#时间线)

示例中的 `/posts/writing/` 是演示文章，请把它换成实际路径。仓库名、组织名和自建服务地址也需要替换。

## 链接与仓库

```markdown
::button[写作教程]{href="/posts/writing/"}
::link[写作教程]{href="/posts/writing/" desc="了解文章编写方法" cover="/images/writing.webp"}
::github[Astro]{repo="withastro/astro" desc="静态站点框架"}
::gitlab[示例项目]{repo="group/project"}
::gitee[示例项目]{repo="team/project"}
::gitea[自建仓库]{repo="team/project" host="https://forge.example.com"}
```

按钮适合一个明确的动作。文章卡片的封面、标题、描述和箭头都能打开同一个地址。`cover` 可省略，此时展示图标。使用示例封面时，请先放入 `public/images/writing.webp`。

站内链接建议写成 `/posts/writing/` 这样的路径。主题会添加部署前缀，并允许浏览器在悬停时预取以斜杠结尾的站内页面。是否实际预取取决于网络和浏览器。外部仓库、邮件和页内锚点不会触发这项预取。仓库卡片展示作者填写的信息，打开文章时不会向仓库平台查询数据。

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
[写作示例](/posts/writing/)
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

:radio[步行]{checked}
:radio[骑行]

按 :kbd[Ctrl] + :kbd[K] 搜索。
:label[已完成]{type="tip"}
:span[重点文字]{type="warning"}
:bubble[悬停解释]{text="这里填写解释"}
:spoiler[门后藏着一只小猫]
:typeit[一段带光标的文字]

:::p{align="center" type="info"}
居中显示的一段内容。
:::
```

`checkbox` 与 `radio` 都是只读展示，适合清单或记录当时的选择。添加 `{checked}` 表示已选，去掉或写 `{checked="false"}` 表示未选。需要收集回答时请另用表单。

`bubble` 的解释由浏览器悬停提示显示，触屏读者需要的关键信息请写进正文。

`keyboard` 是 `kbd` 别名，`hideinline` 是 `spoiler` 别名。`type` 支持五种提示色，`align` 支持 `start / center / end`。`typeit` 使用 CSS 逐字展示。

### 防剧透

鼠标移入 `spoiler` 时显示文字，移开即重新遮住，点击不会锁定。触屏按住查看，松开隐藏。键盘用 Tab 移入和移出。需要读者展开后持续查看的多段内容，可改用 `:::fold`。

`spoiler` 只做视觉遮挡，文字仍会进入网页和搜索，不能用来存放敏感内容。
