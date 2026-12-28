# 字段索引

按[配置面板](panel.md)分组，列出空白博客的 119 项设置。使用文档搜索可直接定位字段。

## 站点与作者

### 站点名称 `siteConfig.title`

默认 `Echo`　浏览器标题、订阅和友链申请资料共用。 <small class="first">`src/config.ts`</small>

### 发布地址 `siteConfig.publicUrl`

默认 留空　GitHub Pages 自动部署或本地预览可留空。其他平台填写完整网址，含部署子路径。改完重启开发服务。 <small>`src/config.ts`</small>

### 副标题 `siteConfig.subtitle`

默认 `记录生活，分享所学。`　用于首页标题、个人卡和文章侧栏，也是关于页座右铭的备用文字。 <small>`src/config.ts`</small>

### 站点简介 `siteConfig.description`

默认 留空　搜索引擎、分享摘要、友链和订阅共用。留空依次取作者简介、副标题、站名。 <small>`src/config.ts`</small>

### 建站日期 `siteConfig.since`

默认 创建日期　只计算运行天数。版权起始年份在「页脚与 404」设置。 <small>`src/config.ts`</small>

### 浏览器图标 `siteConfig.favicon`

默认 `/favicon.svg`　例如 /favicon.svg，对应 public/favicon.svg。 <small>`src/config.ts`</small>

### 作者昵称 `authorConfig.name`

默认 `我`　首页、关于页、文章和页脚共用。 <small>`src/config.ts`</small>

### 作者头像 `authorConfig.avatar`

默认 留空　首页、关于页和文章侧栏共用。导航未单设图标时也会使用。 <small>`src/config.ts`</small>

### 个人简介 `authorConfig.bio`

默认 留空　首页和文章侧栏共用。关于页可另写简介。 <small>`src/config.ts`</small>

### 个人标签 `authorConfig.techStack`

默认 `[]`　每行一个，按顺序显示。清空可隐藏。 <small>`src/config.ts`</small>

### 作者座右铭 `authorConfig.motto`

默认 留空　关于页和文章作者卡共用。留空时使用站点副标题。 <small>`src/config.ts`</small>

## 外观与配色

### 主题色相 `themeConfig.accentHue`

默认 `32`　0–360　拖动滑杆或点选色板。读者保存的个人色相优先。 <small class="first">`src/config.ts`</small>

### 默认明暗 `themeConfig.defaultTheme`

默认 `system`　`light` / `dark` / `system`　首次访问时使用，已有读者的选择优先。 <small>`src/config.ts`</small>

### 正文字号 `themeConfig.font.proseSize`

默认 `1.0625`　0.875–1.5　以 rem 为单位，按浏览器默认 16 px 换算。 <small>`src/config.ts`</small>

### 背景极光 `themeConfig.aurora.enable`

默认 `true`　关闭后隐藏背景光晕和读者端的极光开关。 <small>`src/config.ts`</small>

### 点击图片放大 `themeConfig.imageLightbox`

默认 `true`　适用于正文和说说中的图片。 <small>`src/config.ts`</small>

### 读者外观面板 `displayConfig.enable`

默认 `true`　控制博客导航中的外观入口。 <small>`src/config.ts`</small>

### 允许调整色相 `displayConfig.accentHue`

默认 `true`　只控制读者的滑杆，博客默认色相在上方设置。 <small>`src/config.ts`</small>

### 允许调整极光 `displayConfig.aurora`

默认 `true`　需要开启博客背景极光。 <small>`src/config.ts`</small>

### 显示语言选项 `displayConfig.language`

默认 `true` <small>`src/config.ts`</small>

## 导航与社交

### 导航菜单 `navConfig.menu`

默认 [内建菜单](navigation.md)　拖动手柄或点箭头调整同级顺序。关闭的页面会自动从导航隐藏。 <small class="first">`src/config.ts`</small>

### 导航图标 `navConfig.logo.image`

默认 留空　留空时使用作者头像。 <small>`src/config.ts`</small>

### 更多菜单名称 `navConfig.featureGroup.label`

默认 `更多`　自动收纳未单独列出的图库、工具和时间轴。 <small>`src/config.ts`</small>

### 导航搜索按钮 `navConfig.tools.search`

默认 `true`　只隐藏按钮，快捷键和 404 页入口由站内搜索控制。 <small>`src/config.ts`</small>

### 随机文章按钮 `navConfig.tools.random`

默认 `true` <small>`src/config.ts`</small>

### 明暗切换按钮 `navConfig.tools.theme`

默认 `true`　控制导航按钮，不改变默认明暗。 <small>`src/config.ts`</small>

### 社交链接 `authorConfig.social`

默认 RSS　首页和关于页使用全部可见链接，文章作者卡使用前三个。可单独设置导航栏入口。 <small>`src/config.ts`</small>

## 公告与工具

### 显示站点公告 `announcementConfig.enable`

默认 `false`　沉浸式图库中自动隐藏。 <small class="first">`src/config.ts`</small>

### 公告内容 `announcementConfig.text`

默认 `欢迎来到我的博客。`　建议使用一句简短的话。 <small>`src/config.ts`</small>

### 公告链接 `announcementConfig.link`

默认 留空　可留空，也可填写 / 开头的站内路径或完整网址。 <small>`src/config.ts`</small>

### 链接文字 `announcementConfig.linkText`

默认 `了解更多` <small>`src/config.ts`</small>

### 允许读者关闭 `announcementConfig.dismissible`

默认 `true` <small>`src/config.ts`</small>

### 公告标识 `announcementConfig.id`

默认 `welcome`　更换标识后，之前关闭过公告的读者也能看到新公告。 <small>`src/config.ts`</small>

### 悬浮工具栏 `fabConfig.enable`

默认 `true` <small>`src/config.ts`</small>

### 返回顶部 `fabConfig.top`

默认 `true` <small>`src/config.ts`</small>

### 直达评论区 `fabConfig.comment`

默认 `true`　评论功能启用时生效。 <small>`src/config.ts`</small>

## 首页布局

### 每页文章数 `homeConfig.postsPerPage`

默认 `12`　≥ 1　置顶文章不占分页名额。 <small class="first">`src/data/home.ts`</small>

### 分类筛选栏 `homeConfig.filterBar`

默认 `true`　需要开启「全部文章」页面。 <small>`src/data/home.ts`</small>

### 常用分类数量 `homeConfig.filterMax`

默认 `5`　≥ 1　按文章数从多到少展示。 <small>`src/data/home.ts`</small>

### 个人卡片 `homeConfig.tiles.profile`

默认 `true` <small>`src/data/home.ts`</small>

### 分类卡片 `homeConfig.tiles.categories`

默认 `true`　关闭分类页后卡片仍可显示，但不可跳转。 <small>`src/data/home.ts`</small>

### 标签卡片 `homeConfig.tiles.tags`

默认 `true`　只控制首页，不改变标签目录。 <small>`src/data/home.ts`</small>

### 首页标签数量 `homeConfig.tagsLimit`

默认 `8`　≥ 0　填 0 隐藏标签卡片。 <small>`src/data/home.ts`</small>

### 首页最新说说 `homeConfig.moments.enable`

默认 `true`　只控制首页预览，不改变说说页和搜索。 <small>`src/data/home.ts`</small>

### 说说数量 `homeConfig.moments.limit`

默认 `5`　≥ 0　填 0 隐藏。 <small>`src/data/home.ts`</small>

## 文章阅读

### 头图显示日期 `articleConfig.meta.date`

默认 `true` <small class="first">`src/data/article.ts`</small>

### 头图显示阅读时间 `articleConfig.meta.readingTime`

默认 `true` <small>`src/data/article.ts`</small>

### 头图显示字数 `articleConfig.meta.wordCount`

默认 `true` <small>`src/data/article.ts`</small>

### 头图显示分类 `articleConfig.meta.category`

默认 `true` <small>`src/data/article.ts`</small>

### 侧栏作者卡 `articleConfig.sidebar.author`

默认 `true` <small>`src/data/article.ts`</small>

### 文章信息卡 `articleConfig.sidebar.info`

默认 `true`　包含专注阅读入口。 <small>`src/data/article.ts`</small>

### 推荐卡标题 `articleConfig.sidebar.featuredTitle`

默认 `推荐阅读` <small>`src/data/article.ts`</small>

### 推荐阅读 `articleConfig.sidebar.featured`

默认 `[]`　选中文章后按顺序显示，清空选择即可关闭。单篇 sidebarPosts 优先。 <small>`src/data/article.ts`</small>

### 最近更新标题 `articleConfig.sidebar.recentTitle`

默认 `最近更新`　仅用于文章侧栏，不改变 404 推荐。 <small>`src/data/article.ts`</small>

### 最近更新数量 `articleConfig.sidebar.recentLimit`

默认 `0`　≥ 0　填正数开启，自动跳过已推荐的文章。 <small>`src/data/article.ts`</small>

### 代码块最大高度 `articleConfig.code.maxHeight`

默认 `0`　≥ 0　单位为像素，填 0 不限制。 <small>`src/data/article.ts`</small>

### 专注阅读入口 `articleConfig.focusMode`

默认 `true`　位于文章侧栏的信息卡内。 <small>`src/data/article.ts`</small>

### 文章目录 `articleConfig.toc`

默认 `true`　目录优先显示在侧栏顶部。单篇可用 toc: false 关闭。 <small>`src/data/article.ts`</small>

### 目录层级 `articleConfig.sidebar.tocDepth`

默认 `3`　2–3　2 只显示二级标题，3 也显示三级标题。 <small>`src/data/article.ts`</small>

### 上一篇与下一篇 `articleConfig.prevNext`

默认 `true` <small>`src/data/article.ts`</small>

### 相关文章 `articleConfig.related.enable`

默认 `true` <small>`src/data/article.ts`</small>

### 相关文章数量 `articleConfig.related.limit`

默认 `3`　≥ 1　按分类和标签匹配。 <small>`src/data/article.ts`</small>

### 过时提醒天数 `articleConfig.expire.days`

默认 `365`　≥ 0　距最后一次更新超过该天数时提醒，填 0 关闭。 <small>`src/data/article.ts`</small>

### 文章版权声明 `articleConfig.copyright.enable`

默认 `true` <small>`src/data/article.ts`</small>

### 文章许可协议名称 `articleConfig.copyright.license`

默认 `CC BY-NC-SA 4.0`　仅用于文章末尾。页脚的主题代码协议单独设置。 <small>`src/data/article.ts`</small>

### 许可协议网址 `articleConfig.copyright.url`

默认 `https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans` <small>`src/data/article.ts`</small>

### 分享按钮 `articleConfig.share.enable`

默认 `true` <small>`src/data/article.ts`</small>

## 页面管理

### 全部文章页 `postsConfig.enable`

默认 `true`　/posts/  控制 /posts/ 和首页分类筛选，不会关闭文章详情。 <small class="first">`src/data/posts.ts`</small>

### 默认视图 `postsConfig.defaultView`

默认 `grid`　`grid` / `list`　只影响全部文章页。读者保存的视图优先。 <small>`src/data/posts.ts`</small>

### 归档页 `archiveConfig.enable`

默认 `true`　/archive/  按年份查看文章。 <small class="first">`src/data/archive.ts`</small>

### 归档统计 `archiveConfig.stats`

默认 `true`　显示文章、字数、分类和标签总数。 <small>`src/data/archive.ts`</small>

### 分类页 `categoriesConfig.enable`

默认 `true`　/categories/  控制目录和分类详情。首页卡片可独立显示。 <small class="first">`src/data/categories.ts`</small>

### 紧凑显示阈值 `categoriesConfig.compactAfter`

默认 `6`　≥ 0　分类数超过该值时显示搜索栏，填 0 始终紧凑。 <small>`src/data/categories.ts`</small>

### 紧凑目录大卡数量 `categoriesConfig.featuredLimit`

默认 `3`　≥ 0　填 0 全部使用小卡。 <small>`src/data/categories.ts`</small>

### 每类预览文章数 `categoriesConfig.previewLimit`

默认 `3`　≥ 0　填 0 隐藏文章标题。 <small>`src/data/categories.ts`</small>

### 标签页 `tagsConfig.enable`

默认 `true`　/tags/  控制目录和标签详情。首页标签数量单独设置。 <small class="first">`src/data/tags.ts`</small>

### 最低文章数 `tagsConfig.minCount`

默认 `1`　≥ 1　仅筛选标签目录。 <small>`src/data/tags.ts`</small>

### 目录标签上限 `tagsConfig.limit`

默认 `0`　≥ 0　先按文章数筛选，再限制数量。填 0 不限。 <small>`src/data/tags.ts`</small>

### 突出显示的标签数 `tagsConfig.featuredLimit`

默认 `8`　≥ 0　仅在按热度排序时生效。 <small>`src/data/tags.ts`</small>

### 系列页 `seriesConfig.enable`

默认 `true`　/series/  同时控制文章旁的系列入口。 <small class="first">`src/data/series.ts`</small>

### 说说页 `momentsConfig.enable`

默认 `true`　/moments/  关闭后首页预览和说说搜索一并隐藏。 <small class="first">`src/data/moments.ts`</small>

### 说说最大列数 `momentsConfig.columns`

默认 `3`　1–3　窄屏自动使用一列。 <small>`src/data/moments.ts`</small>

### 友链页 `friendsConfig.enable`

默认 `false`　/friends/ <small class="first">`src/data/friends.ts`</small>

### 关于页 `aboutConfig.enable`

默认 `true`　/about/  只控制关于页，不隐藏首页和文章里的作者资料。 <small class="first">`src/data/about.ts`</small>

### 关于页简介 `aboutConfig.intro`

默认 留空　单独填写只影响关于页，留空时沿用作者简介。 <small>`src/data/about.ts`</small>

### 关于页标签 `aboutConfig.tags`

默认 `[]`　每行一个，例如摄影、散步。清空可隐藏。 <small>`src/data/about.ts`</small>

### 技能列表 `aboutConfig.skills`

默认 `[]`　每行一个，例如 Astro 或 TypeScript。 <small>`src/data/about.ts`</small>

### 经历标题 `aboutConfig.experienceTitle`

默认 留空　留空显示「我的经历」。 <small>`src/data/about.ts`</small>

### 经历与手记 `aboutConfig.experiences`

默认 `[]`　选择起止月份即可生成生涯时间轴。点击预览中的名称可编辑对应经历。选择“自由填写”可以写手记。清空所有条目后隐藏。 <small>`src/data/about.ts`</small>

### 关于页正文 `aboutConfig.story`

默认 留空　支持 Markdown。清空可隐藏。 <small>`src/data/about.ts`</small>

### 留言板页 `guestbookConfig.enable`

默认 `false`　/guestbook/  写留言需启用 Twikoo，未接入时只显示空状态。 <small class="first">`src/data/guestbook.ts`</small>

### 图库页 `galleryConfig.enable`

默认 `false`　/gallery/  保留原图和图库数据。 <small class="first">`src/data/gallery.ts`</small>

### 图库布局 `galleryConfig.layout`

默认 `wall`　`wall` / `albums`　沉浸式布局隐藏公告、页脚和悬浮工具。 <small>`src/data/gallery.ts`</small>

### 工具页 `toolsConfig.enable`

默认 `false`　/tools/ <small class="first">`src/data/tools.ts`</small>

### 时间轴页 `timelineConfig.enable`

默认 `false`　/timeline/ <small class="first">`src/data/timeline.ts`</small>

### 评论服务 `commentDefaults.provider`

默认 `none`　`none` / `twikoo`　文章、说说和留言板共用。选择 Twikoo 后填写公开服务地址。 <small class="first">`src/config.ts`</small>

### Twikoo 环境 ID 或服务地址 `commentDefaults.envId`

默认 留空　仅填写公开的云环境 ID 或 HTTP(S) 服务地址，不要填写管理密钥。 <small>`src/config.ts`</small>

### Twikoo 区域 `commentDefaults.region`

默认 留空　可选，按服务端配置填写。 <small>`src/config.ts`</small>

## 搜索与收录

### 站内搜索 `searchConfig.enable`

默认 `true`　控制搜索索引、导航搜索、快捷键和 404 页搜索入口。 <small class="first">`src/config.ts`</small>

### 搜索快捷键 `searchConfig.hotkey`

默认 `true`　Ctrl / ⌘ + K 或斜杠键。隐藏导航按钮后仍可用。 <small>`src/config.ts`</small>

### 搜索说说 `searchConfig.moments`

默认 `true`　只影响搜索结果，不改变首页预览。 <small>`src/config.ts`</small>

### 搜索结果上限 `searchConfig.limit`

默认 `8`　≥ 1　同时限制初始推荐数量。 <small>`src/config.ts`</small>

### 每条正文索引字数 `searchConfig.indexChars`

默认 `8000`　≥ 0　用于文章和说说。填 0 不索引正文，保留标题等公开信息。 <small>`src/config.ts`</small>

### 初始推荐条数 `searchConfig.initialLimit`

默认 `6`　≥ 0　本地搜索未输入时展示，最多为结果上限。 <small>`src/config.ts`</small>

### 搜索超时秒数 `searchConfig.timeoutSeconds`

默认 `12`　1–60 <small>`src/config.ts`</small>

### RSS 订阅 `seoConfig.rss.enable`

默认 `true`　关闭后隐藏订阅入口，订阅文件不再包含文章。 <small>`src/config.ts`</small>

### 订阅文章上限 `seoConfig.rss.limit`

默认 `30`　≥ 1 <small>`src/config.ts`</small>

### 站点地图 `seoConfig.sitemap.enable`

默认 `true`　仅正式构建生成。 <small>`src/config.ts`</small>

### 搜索引擎结构化数据 `seoConfig.jsonLd`

默认 `true` <small>`src/config.ts`</small>

### 默认分享图 `seoConfig.defaultImage`

默认 留空　没有文章封面时使用，留空则不输出。 <small>`src/config.ts`</small>

## 页脚与 404

### 页脚寄语 `footerConfig.note`

默认 留空　留空隐藏。 <small class="first">`src/config.ts`</small>

### 版权起始年份 `footerConfig.startYear`

默认 创建年份　1000–9999　只影响版权年份，不影响建站天数。 <small>`src/config.ts`</small>

### 显示已运行天数 `footerConfig.runtime`

默认 `false` <small>`src/config.ts`</small>

### 显示框架与主题署名 `footerConfig.poweredBy`

默认 `true` <small>`src/config.ts`</small>

### 404 标题 `errorPageConfig.title`

默认 `这一页不在这里` <small class="first">`src/data/404.ts`</small>

### 404 提示 `errorPageConfig.text`

默认 `链接可能已经失效，或者文章被移动了位置。` <small>`src/data/404.ts`</small>

### 推荐最近文章 `errorPageConfig.recommend`

默认 `true` <small>`src/data/404.ts`</small>

### 404 推荐标题 `errorPageConfig.recentTitle`

默认 `最近发布`　与文章侧栏的最近更新标题分开设置。 <small>`src/data/404.ts`</small>

### 404 推荐篇数 `errorPageConfig.recentLimit`

默认 `3`　≥ 0　填 0 隐藏推荐。 <small>`src/data/404.ts`</small>
