# 字段索引

按[配置面板](panel.md)分组，列出空白博客的 113 项设置。使用文档搜索可直接定位字段。

## 站点与作者

`src/config.ts`

### 站点名称 `siteConfig.title`

默认 `Echo`　浏览器标题、订阅和友链申请资料共用。

### 副标题 `siteConfig.subtitle`

默认 `记录生活，分享所学。`　用于首页标题、个人卡和文章侧栏，也是关于页座右铭的备用文字。

### 站点简介 `siteConfig.description`

默认 `我的个人博客`　搜索引擎、分享摘要和订阅共用，留空时沿用作者简介或副标题。

### 建站日期 `siteConfig.since`

默认 创建日期　只计算运行天数。版权起始年份在「页脚与 404」设置。

### 浏览器图标 `siteConfig.favicon`

默认 `/favicon.svg`　例如 /favicon.svg，对应 public/favicon.svg。

### 作者昵称 `authorConfig.name`

默认 `我`　首页、关于页、文章和页脚共用。

### 作者头像 `authorConfig.avatar`

默认 留空　首页、关于页和文章侧栏共用。导航未单设图标时也会使用。

### 个人简介 `authorConfig.bio`

默认 留空　首页和文章侧栏共用。关于页可另写简介。

### 个人标签 `authorConfig.techStack`

默认 `[]`　每行一个，按顺序显示。清空可隐藏。

### 作者座右铭 `authorConfig.motto`

默认 留空　关于页和文章作者卡共用。留空时使用站点副标题。

## 外观与配色

`src/config.ts`

### 主题色相 `themeConfig.accentHue`

默认 `32`　0–360　拖动滑杆或点选色板。读者保存的个人色相优先。

### 默认明暗 `themeConfig.defaultTheme`

默认 `system`　`light` / `dark` / `system`　首次访问时使用，已有读者的选择优先。

### 正文字号 `themeConfig.font.proseSize`

默认 `1.0625`　0.875–1.5　以 rem 为单位，按浏览器默认 16 px 换算。

### 点击图片放大 `themeConfig.imageLightbox`

默认 `true`　适用于正文和说说中的图片。

### 读者外观面板 `displayConfig.enable`

默认 `true`　控制博客导航中的外观入口。

### 允许调整色相 `displayConfig.accentHue`

默认 `true`　只控制读者的滑杆，博客默认色相在上方设置。

### 显示语言选项 `displayConfig.language`

默认 `true`

## 导航与社交

`src/config.ts`

### 导航菜单 `navConfig.menu`

默认 [内建菜单](navigation.md)　拖动手柄或点箭头调整同级顺序。关闭的页面会自动从导航隐藏。

### 导航图标 `navConfig.logo.image`

默认 留空　留空时使用作者头像。

### 更多菜单名称 `navConfig.featureGroup.label`

默认 `更多`　自动收纳未单独列出的图库、工具和时间轴。

### 导航搜索按钮 `navConfig.tools.search`

默认 `true`　只隐藏按钮，快捷键和 404 页入口由站内搜索控制。

### 随机文章按钮 `navConfig.tools.random`

默认 `true`

### 明暗切换按钮 `navConfig.tools.theme`

默认 `true`　控制导航按钮，不改变默认明暗。

### 社交链接 `authorConfig.social`

默认 RSS　首页和关于页使用全部可见链接，文章作者卡使用前三个。可单独设置导航栏入口。

## 公告与工具

`src/config.ts`

### 显示站点公告 `announcementConfig.enable`

默认 `false`　沉浸式图库中自动隐藏。

### 公告内容 `announcementConfig.text`

默认 `欢迎来到我的博客。`　建议使用一句简短的话。

### 公告链接 `announcementConfig.link`

默认 留空　可留空，也可填写 / 开头的站内路径或完整网址。

### 链接文字 `announcementConfig.linkText`

默认 `了解更多`

### 允许读者关闭 `announcementConfig.dismissible`

默认 `true`

### 公告标识 `announcementConfig.id`

默认 `welcome`　更换标识后，之前关闭过公告的读者也能看到新公告。

### 悬浮工具栏 `fabConfig.enable`

默认 `true`

### 返回顶部 `fabConfig.top`

默认 `true`

### 直达评论区 `fabConfig.comment`

默认 `true`　评论功能启用时生效。

## 首页布局

`src/data/home.ts`

### 每页文章数 `homeConfig.postsPerPage`

默认 `12`　≥ 1　置顶文章不占分页名额。

### 分类筛选栏 `homeConfig.filterBar`

默认 `true`　需要开启「全部文章」页面。

### 常用分类数量 `homeConfig.filterMax`

默认 `5`　≥ 1　按文章数从多到少展示。

### 个人卡片 `homeConfig.tiles.profile`

默认 `true`

### 分类卡片 `homeConfig.tiles.categories`

默认 `true`　关闭分类页后卡片仍可显示，但不可跳转。

### 标签卡片 `homeConfig.tiles.tags`

默认 `true`　只控制首页，不改变标签目录。

### 首页标签数量 `homeConfig.tagsLimit`

默认 `8`　≥ 0　填 0 隐藏标签卡片。

### 首页最新说说 `homeConfig.moments.enable`

默认 `true`　只控制首页预览，不改变说说页和搜索。

### 说说数量 `homeConfig.moments.limit`

默认 `5`　≥ 0　填 0 隐藏。

## 文章阅读

`src/data/article.ts`

### 头图显示日期 `articleConfig.meta.date`

默认 `true`

### 头图显示阅读时间 `articleConfig.meta.readingTime`

默认 `true`

### 头图显示字数 `articleConfig.meta.wordCount`

默认 `true`

### 头图显示分类 `articleConfig.meta.category`

默认 `true`

### 侧栏作者卡 `articleConfig.sidebar.author`

默认 `true`

### 文章信息卡 `articleConfig.sidebar.info`

默认 `true`　包含专注阅读入口。

### 推荐卡标题 `articleConfig.sidebar.featuredTitle`

默认 `推荐阅读`

### 推荐阅读 `articleConfig.sidebar.featured`

默认 `[]`　选中文章后按顺序显示，清空选择即可关闭。单篇 sidebarPosts 优先。

### 最近更新标题 `articleConfig.sidebar.recentTitle`

默认 `最近更新`　仅用于文章侧栏，不改变 404 推荐。

### 最近更新数量 `articleConfig.sidebar.recentLimit`

默认 `0`　≥ 0　填正数开启，自动跳过已推荐的文章。

### 代码块最大高度 `articleConfig.code.maxHeight`

默认 `0`　≥ 0　单位为像素，填 0 不限制。

### 专注阅读入口 `articleConfig.focusMode`

默认 `true`　位于文章侧栏的信息卡内。

### 文章目录 `articleConfig.toc`

默认 `true`　目录优先显示在侧栏顶部。单篇可用 toc: false 关闭。

### 目录层级 `articleConfig.sidebar.tocDepth`

默认 `3`　2–3　2 只显示二级标题，3 也显示三级标题。

### 上一篇与下一篇 `articleConfig.prevNext`

默认 `true`

### 相关文章 `articleConfig.related.enable`

默认 `true`

### 相关文章数量 `articleConfig.related.limit`

默认 `3`　≥ 1　按分类和标签匹配。

### 过时提醒天数 `articleConfig.expire.days`

默认 `365`　≥ 0　距最后一次更新超过该天数时提醒，填 0 关闭。

### 文章版权声明 `articleConfig.copyright.enable`

默认 `true`

### 文章许可协议名称 `articleConfig.copyright.license`

默认 `CC BY-NC-SA 4.0`　仅用于文章末尾。页脚的主题代码协议单独设置。

### 许可协议网址 `articleConfig.copyright.url`

默认 `https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans`

### 分享按钮 `articleConfig.share.enable`

默认 `true`

## 页面管理

`src/data/posts.ts`

### 全部文章页 `postsConfig.enable`

默认 `true`　/posts/  控制 /posts/ 和首页分类筛选，不会关闭文章详情。

### 默认视图 `postsConfig.defaultView`

默认 `grid`　`grid` / `list`　只影响全部文章页。读者保存的视图优先。

`src/data/archive.ts`

### 归档页 `archiveConfig.enable`

默认 `true`　/archive/  按年份查看文章。

### 归档统计 `archiveConfig.stats`

默认 `true`　显示文章、字数、分类和标签总数。

`src/data/categories.ts`

### 分类页 `categoriesConfig.enable`

默认 `true`　/categories/  控制目录和分类详情。首页卡片可独立显示。

### 紧凑显示阈值 `categoriesConfig.compactAfter`

默认 `6`　≥ 0　分类数超过该值时显示搜索栏，填 0 始终紧凑。

### 紧凑目录大卡数量 `categoriesConfig.featuredLimit`

默认 `3`　≥ 0　填 0 全部使用小卡。

### 每类预览文章数 `categoriesConfig.previewLimit`

默认 `3`　≥ 0　填 0 隐藏文章标题。

`src/data/tags.ts`

### 标签页 `tagsConfig.enable`

默认 `true`　/tags/  控制目录和标签详情。首页标签数量单独设置。

### 最低文章数 `tagsConfig.minCount`

默认 `1`　≥ 1　仅筛选标签目录。

### 目录标签上限 `tagsConfig.limit`

默认 `0`　≥ 0　先按文章数筛选，再限制数量。填 0 不限。

### 突出显示的标签数 `tagsConfig.featuredLimit`

默认 `8`　≥ 0　仅在按热度排序时生效。

`src/data/series.ts`

### 系列页 `seriesConfig.enable`

默认 `true`　/series/  同时控制文章旁的系列入口。

`src/data/moments.ts`

### 说说页 `momentsConfig.enable`

默认 `true`　/moments/  关闭后首页预览和说说搜索一并隐藏。

### 说说最大列数 `momentsConfig.columns`

默认 `3`　1–3　窄屏自动使用一列。

`src/data/friends.ts`

### 友链页 `friendsConfig.enable`

默认 `false`　/friends/

`src/data/about.ts`

### 关于页 `aboutConfig.enable`

默认 `true`　/about/  只控制关于页，不隐藏首页和文章里的作者资料。

### 关于页简介 `aboutConfig.intro`

默认 留空　单独填写只影响关于页，留空时沿用作者简介。

### 关于页标签 `aboutConfig.tags`

默认 `[]`　每行一个，例如摄影、散步。清空可隐藏。

### 技能列表 `aboutConfig.skills`

默认 `[]`　每行一个，例如 Astro 或 TypeScript。

### 经历标题 `aboutConfig.experienceTitle`

默认 留空　留空显示「我的经历」。

### 经历与手记 `aboutConfig.experiences`

默认 `[]`　选择起止月份即可生成生涯时间轴。点击预览中的名称可编辑对应经历。选择“自由填写”可以写手记。清空所有条目后隐藏。

### 关于页正文 `aboutConfig.story`

默认 留空　支持 Markdown。清空可隐藏。

`src/data/guestbook.ts`

### 留言板页 `guestbookConfig.enable`

默认 `false`　/guestbook/

`src/data/gallery.ts`

### 图库页 `galleryConfig.enable`

默认 `false`　/gallery/  保留原图和图库数据。

### 图库布局 `galleryConfig.layout`

默认 `wall`　`wall` / `albums`　沉浸式布局隐藏公告、页脚和悬浮工具。

`src/data/tools.ts`

### 工具页 `toolsConfig.enable`

默认 `false`　/tools/

`src/data/timeline.ts`

### 时间轴页 `timelineConfig.enable`

默认 `false`　/timeline/

## 搜索与收录

`src/config.ts`

### 站内搜索 `searchConfig.enable`

默认 `true`　控制搜索索引、导航搜索、快捷键和 404 页搜索入口。

### 搜索快捷键 `searchConfig.hotkey`

默认 `true`　Ctrl / ⌘ + K 或斜杠键。隐藏导航按钮后仍可用。

### 搜索说说 `searchConfig.moments`

默认 `true`　只影响搜索结果，不改变首页预览。

### 搜索结果上限 `searchConfig.limit`

默认 `8`　≥ 1　同时限制初始推荐数量。

### 每条正文索引字数 `searchConfig.indexChars`

默认 `8000`　≥ 0　用于文章和说说。填 0 不索引正文，保留标题等公开信息。

### 初始推荐条数 `searchConfig.initialLimit`

默认 `6`　≥ 0　本地搜索未输入时展示，最多为结果上限。

### 搜索超时秒数 `searchConfig.timeoutSeconds`

默认 `12`　1–60　允许 1 到 60 秒。

### RSS 订阅 `seoConfig.rss.enable`

默认 `true`　关闭后隐藏订阅入口，订阅文件不再包含文章。

### 订阅文章上限 `seoConfig.rss.limit`

默认 `30`　≥ 1

### 站点地图 `seoConfig.sitemap.enable`

默认 `true`　仅正式构建生成。

### 搜索引擎结构化数据 `seoConfig.jsonLd`

默认 `true`

### 默认分享图 `seoConfig.defaultImage`

默认 留空　没有文章封面时使用，留空则不输出。

## 页脚与 404

`src/config.ts`

### 页脚寄语 `footerConfig.note`

默认 留空　留空隐藏。

### 版权起始年份 `footerConfig.startYear`

默认 创建年份　1000–9999　只影响版权年份，不影响建站天数。

### 显示已运行天数 `footerConfig.runtime`

默认 `false`

### 显示框架与主题署名 `footerConfig.poweredBy`

默认 `true`

`src/data/404.ts`

### 404 标题 `errorPageConfig.title`

默认 `这一页不在这里`

### 404 提示 `errorPageConfig.text`

默认 `链接可能已经失效，或者文章被移动了位置。`

### 推荐最近文章 `errorPageConfig.recommend`

默认 `true`

### 404 推荐标题 `errorPageConfig.recentTitle`

默认 `最近发布`　与文章侧栏的最近更新标题分开设置。

### 404 推荐篇数 `errorPageConfig.recentLimit`

默认 `3`　≥ 0　填 0 隐藏推荐。
