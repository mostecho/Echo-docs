# 卡片组件

在正文里插入文章链接、仓库卡片、对话和时间线。复制示例后，把 `/posts/writing/`、仓库名和服务地址换成自己的。

查看效果　[行内标记](/posts/components/#行内标记) · [卡片与仓库](/posts/components/#卡片与仓库) · [对话](/posts/components/#一段对话) · [时间线](/posts/components/#时间线)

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

如果标题里有方括号，可以把名称放到 `title` 属性中。第一种写法适合夹在句子里，第二种独占一行。

```markdown
下一步可以 :btn{title="回到首页" url="/"} 看看。

::link{title="写作教程" url="/posts/writing/" desc="从草稿到发布"}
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

## 对话

用 `chatbox` 包住消息，标题可以写成 `[去看日出]` 或 `{title="去看日出"}`。每条消息单独写一行，`me` 表示自己发出的消息，`name` 可以给任何一方指定名字。省略名字时默认显示“我”或“对方”。

```markdown
:::chatbox[去看日出]
::chat[明早几点在码头见？]{name="阿岚"}
::chat[05:10。记得带上 **防风外套**。]{me}
::chat[那我带两杯热豆浆。]{name="阿岚"}
:::
```

对话会随文章一起生成静态页面。要在同一条消息里分段，改用下方的多行写法。注意外层的四个冒号。

```markdown
::::chatbox{title="路线"}
:::chat{me}
先沿栈道走到灯塔。

回程走堤岸内侧的小路。
:::
::::
```

## 时间线

文章里的时间线按书写顺序展示。标题里可以直接写 `05:10`。想按年月画出不同长度的色条，请看[关于页的生涯时间轴](../pages/about.md#画一条生涯时间轴)。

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
:bubble[蓝调时刻]{text="这里填写解释"}
:spoiler[门后藏着一只小猫]
:typeit[海风比闹钟早到了五分钟。]

::p[这一句靠右显示]{align="end"}

:::p{align="center" type="info"}
居中显示的一段内容。
:::
```

`checkbox` 与 `radio` 都是只读展示，适合清单或记录当时的选择。添加 `{checked}` 表示已选，去掉或写 `{checked="false"}` 表示未选。需要收集回答时请另用表单。

`bubble` 支持鼠标悬停、键盘 Tab 聚焦和触屏轻点。按 Esc 或点空白处可收起。旧浏览器会保留原生悬停提示，重要信息建议也写进正文。

`keyboard` 是 `kbd` 别名，`hideinline` 是 `spoiler` 别名。`type` 支持五种提示色，`align` 支持 `start / center / end`。`typeit` 适合短句，第一次滚到这段文字或展开所在折叠框时播放。关闭动效后直接显示全文。

### 防剧透

鼠标移入 `spoiler` 时遮罩渐隐，文字逐渐清晰。移开会重新遮住，点击不会锁定。关闭博客动效或开启系统的减少动态效果后，会直接切换。触屏按住查看，松开隐藏。键盘用 Tab 移入和移出。需要读者展开后持续查看的多段内容，可改用 `:::fold`。

`spoiler` 只做视觉遮挡，文字仍会进入网页和搜索，不能用来存放敏感内容。
