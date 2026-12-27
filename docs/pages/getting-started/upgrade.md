# 升级与回退

在博客根目录打开 `echo-theme.json` 查看主题版本。先备份、再预检，确认没有冲突后才应用更新。文章、说说、个人资料和图片会保留。

- 使用 pnpm 请先读[锁文件说明](#使用-pnpm-的站点)。
- 找不到升级脚本或清单时，请看[早期版本升级](#从-010-首次升级)。
- 旧文章嵌入过其他平台视频时，先看[近期版本的变化](#近期版本的变化)。新版播放器仅保留 B 站。

## 开始前

1. 保存编辑中的文件，关掉开发服务器、配置面板、图片处理和其他写入程序。先为整个站点做一次独立备份。Git 可能忽略了草稿、图片和 `.env.local`，请另外妥善保存。
2. 下载 [Echo 官方空白主题](https://mostecho.github.io/Echo-demo/downloads/echo-theme.zip) 或从 [Echo-demo 仓库](https://github.com/mostecho/Echo-demo) 取得对应版本，核对版本号与发布说明。如果提供 `SHA256SUMS`，先核对压缩包。清单用于发现文件差异，不能证明下载来源。
3. 在博客目录**外**解压新版，找出包含 `package.json`、`echo-theme.json` 和 `scripts/` 的目录。将其命名为 `echo-theme`，或替换下面命令中的路径。不要向旧站解压，也不要对旧站重跑建站向导。

```text
工作区/
├── my-blog/        自己的博客，终端在这里
│   ├── package.json
│   └── src/
└── echo-theme/     新版原始主题
    ├── echo-theme.json
    └── scripts/upgrade.mjs
```

## 先预检再应用

在 `my-blog/` 打开终端。预检无需下载依赖，路径有空格时用双引号包住整个路径。

```bash
node scripts/upgrade.mjs ../echo-theme
```

检查版本和每个文件的处理方式。看到「仅预检」时站点没有变化。看到「冲突」时整次操作会停止，先看下方处理方法。确认版本和路径正确后执行：

```bash npm
node scripts/upgrade.mjs ../echo-theme --apply
npm ci
npm run verify
```

```bash pnpm
node scripts/upgrade.mjs ../echo-theme --apply
pnpm install
pnpm run verify
```

`--apply` 会重新比较文件，保存本次备份并更新源码。依赖安装与构建分别执行。请看每条命令的退出状态，失败时先排查或回退。检查预览首页、旧文章地址、搜索、图库和评论，再按[正式构建](../deployment/hosting.md#正式构建)验收。使用 Git 时检查差异并把 `echo-theme.json` 和主题更新一起提交。请排除 `output/`、`.env.local` 和私人资料。

## 什么会更新

| 范围 | 处理方式 |
| --- | --- |
| `src/content/`、`src/config.ts`、`src/data/` | 保留原文件，包括文章、说说、草稿、作者、页面配置与图库清单。已经删除的示例不会重新出现 |
| `public/`、`assets/`、`src/styles/custom.css` | 保留附件、头像、图库原图、预览图和[自定义样式](../customization/styles.md) |
| `.env*`、`.github/`、`netlify.toml`、`vercel.json`、`tsconfig.json` | 保留本地配置。若新版要求新增环境变量或部署参数，请按发行说明单独设置 |
| 组件、页面、主题样式、构建脚本、`astro.config.mjs`、`src/content.config.ts` | 按清单比较原版、本地和新版。只有上游改动时更新或移除，只有本地改动时保留。双方改到同一文件且结果不同时停止 |
| `package.json` | 逐项合并脚本、依赖、覆盖规则和 Node 要求。保留自己的项目名、自定义命令及其他元数据。使用模板原名称和版本时跟随主题提升版本 |
| `package-lock.json` | 无本地修改时跟随新版。新版只改模板版本号时可保留定制锁文件。双方同时调整依赖锁时需手动合并 |
| `echo-theme.json` | 成功升级后换成新版清单。它记录上游文件摘要，不能在个人站点重新生成 |

## 冲突怎么处理

- **同一个组件两边都改了**。例如 `src/layouts/Base.astro` 有自定义页头，而新版也改了这个文件。先把自己的版本另存到站外，比较旧版、本站和新版。把冲突文件暂时恢复为对应旧版的原文件，重新预检并应用。再将自己的页头改动移到新文件上，检查差异并验证。若希望保留修改后的文件并回退，先看下节的保护规则。
- **同名新增文件或本地删除**。检查新文件是否和自己的页面重名，先在副本中改名或迁移。确认确实需要旧文件时再从原始版本恢复。
- **自定义 npm 依赖或脚本**。记录冲突的键及其值，另存两个 package 文件。先在副本恢复原版本对应项并升级，再逐个加回自定义依赖并重建锁文件。运行 `npm ci` 和 `npm run verify`。
- **摘要不符、同版本内容不同或路径异常**。检查下载是否完整、是否解压了正确版本、主题目录是否混入自定义文件或链接。不要通过编辑摘要绕过检查。工具不接受降级，可用最近的升级备份恢复。

## 回退与中断恢复

```bash npm
node scripts/upgrade.mjs --rollback
npm ci
npm run verify
```

```bash pnpm
node scripts/upgrade.mjs --rollback
pnpm install
pnpm run verify
```

如果站内升级脚本缺失，在博客根目录运行 `node ../echo-theme/scripts/upgrade.mjs --rollback`，然后重装依赖，再执行原版本的检查命令。

- `output/theme-upgrade/last.json` 只保留最近一次成功升级实际改动的文件。重复执行同一版本不会刷新备份。升级后新写的文章和修改过的站点配置不会被回退。请勿将备份上传到公开仓库。
- 如果升级后又改了本次替换的主题文件，回退会在写入前停止。先另存这些新改动，将提示的文件恢复到刚升级时的状态，再重试。
- 写入出错时工具会尝试撤销已经完成的写入。进程被强制关闭可能留下 `pending.json`。保留它，先检查 `operation.lock` 中的进程号，确认升级或回退进程已退出后才移走残留的锁文件，再执行回退。不要先删除 `output/`。
- 缺失或损坏的升级备份无法用于可靠回退。请从单独保存的完整备份恢复，核对升级之后新写的内容。回退不会自动重新部署线上网站。

## 使用 pnpm 的站点

先提交自己的 `pnpm-lock.yaml`。升级来源请用包含 `package-lock.json` 的原版主题 ZIP。升级器会核验发行包，并保留站点自己的 pnpm 锁文件。应用或回退后用 `pnpm install` 安装依赖，再运行 `pnpm run verify`。

主题回退不会还原 pnpm 生成的锁文件。需要精确复现旧依赖时，从升级前的 Git 备份取回 `pnpm-lock.yaml` 并运行 `pnpm install --frozen-lockfile`。升级成功后请检查并提交锁文件变更。

## 近期版本的变化

0.1.16 起，[图表与乐谱](../widgets/charts.md)默认显示，原有代码块可以保留。平台播放器仅保留 B 站。升级前请在文章和说说中搜索旧的视频嵌入标签，将其他平台的视频改成 `[观看视频](原视频网址)`。升级工具不会替你改写正文。升级后若只看到标题，请从 Git 备份找到原链接并补上。

0.1.15 支持在面板选择经历月份和颜色，自动预览[生涯时间轴](../pages/about.md#画一条生涯时间轴)。升级后，文章和说说里的[平台视频](../widgets/media.md#平台视频)会在接近屏幕时自动连接视频平台加载播放器，播放仍由读者控制。需要避免自动连接时，可将嵌入视频改成普通链接。

0.1.14 修复了正文和时间线里的时间缺失，新增了[对话写法](../widgets/cards.md#对话)。原有经历仍然按列表显示。想启用横向时间轴，请按[旧站升级说明](../pages/about.md#旧站升级)更新关于页的类型和时间范围。

0.1.13 精简了维护命令，原先依赖 `npm run images` 等命令的自动任务请按[对照表](install.md#旧命令与维护工具)更新。升级会保留你自己的页面配置。关于页的新标题和可点击手记可按[关于页教程](../pages/about.md)选用。

<details id="早期版本变化">
<summary>0.1.10 及更早版本的配置与插件变化</summary>

0.1.4 起的建站命令只影响新建博客。升级已有站点时，旧的演示文章、说说和自定义外链会和其他内容一样保留。若想移除其中某一篇，先检查它是否已经改写过，再核对其他文章、菜单和侧栏推荐对它的引用。不要把新版模板直接覆盖到旧站。

0.1.5 起，文章目录移到侧栏顶部。升级会保留已有站点的推荐设置。如果你也想关闭两组文章列表，请参考[自定义侧栏](../customization/sidebar.md)，清空推荐文章并将最近更新数量设为零。

0.1.10 起，Echo 用 Astro 已有的 Sätteri 处理 Markdown 和 MDX。使用主题默认配置时，照常升级并运行 `npm ci` 即可。原有文章、外挂标签和公式的写法不变。请保留新版 `package-lock.json`，以便部署环境安装相同版本的依赖。

如果自己在 `astro.config.mjs` 中加过 `remarkPlugins` 或 `rehypePlugins`，请先在副本中检查插件兼容性。Sätteri 分别提供 `mdastPlugins` 和 `hastPlugins`，插件接口不同，不能只改配置项名称。先给自定义插件找到对应实现，再合并配置并预览相关页面。自定义组件直接导入的 npm 包也应在自己的 `package.json` 中声明。

</details>

## 从 0.1.0 首次升级

旧站没有 `scripts/upgrade.mjs` 时，在**旧博客目录**借用新版脚本。第一行仅预检，核对成功后再继续。若旧升级器不认识新清单格式，也可以按新版发行说明使用此入口。

```bash
node ../echo-theme/scripts/upgrade.mjs ../echo-theme
node ../echo-theme/scripts/upgrade.mjs ../echo-theme --apply
npm ci
npm run verify
```

工具根据多个原始文件识别 0.1.0 的早期模板和带配置面板的预览模板。无法识别时不会写入。先在旧版备份中查找原始清单，老模板没有清单时请在副本中对照当时的原始发行包还原用于识别的文件，记录好自己的修改。不要把新版清单复制到旧站冒充已升级。

### 缺少新字段怎么办

以下是 0.1.1 读取旧配置时提供的默认值。缺少这些行也能运行。面板只会编辑能在源码中定位到的字段，若希望自定义缺失项，请在对应对象中手动增加字段。已写过的值请保留，特别是有意设置的 `0`。

| 文件 | 已有对象 | 可选字段及默认值 |
| --- | --- | --- |
| `src/config.ts` | `searchConfig` | `initialLimit: 6`、`timeoutSeconds: 12` |
| `src/data/article.ts` | `articleConfig.sidebar` | `recentTitle: '最近更新'`、`tocDepth: 3 as 2 \| 3` |
| `src/data/categories.ts` | `categoriesConfig` | `compactAfter: 6`、`featuredLimit: 3` |
| `src/data/tags.ts` | `tagsConfig` | `featuredLimit: 8` |
| `src/data/404.ts` | `errorPageConfig` | `recentTitle: '最近发布'`、`recentLimit: 3` |

例如只想关闭搜索框初始推荐，就把下面这行加入现有的 `searchConfig` 对象中。

```ts
initialLimit: 0,
```

旧站还应检查 `seoConfig.sitemap.enable` 是否直接写了 `true` 或 `false`，以及文章地址是否存在大小写或 Unicode 规范化后的重复。需要更改网址时请配置[旧链接跳转](../deployment/old-links.md)。
