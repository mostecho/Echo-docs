# 搜索

个人博客可以先用默认的本地搜索，无需注册服务。文章变多后，可在 `src/config.ts` 的 `searchConfig` 中切换到 Pagefind 或 Algolia。

## 公共设置

```ts
enable: true,
provider: env('PUBLIC_SEARCH_PROVIDER', 'local'),
hotkey: true,     // Ctrl/⌘ + K 或 / 唤起
limit: 8,         // 最多显示结果数
initialLimit: 6,  // 未输入关键词时的本地推荐条数，0 隐藏
timeoutSeconds: 12, // 请求超时秒数，1–60
indexChars: 8000, // 每篇写入搜索索引的正文字符上限
moments: true,    // 索引说说
```

隐藏和草稿文章不进入正式索引，加密文章只提供公开信息。正文索引字数填 0 时，标题、分类、标签和公开摘要等信息仍可参与搜索。若要避免收录，请检查内容的可见性设置。

只想隐藏导航搜索按钮时关闭 `navConfig.tools.search`。快捷键由 `searchConfig.hotkey` 控制。关闭 `searchConfig.enable` 才会一并停用搜索功能。

## 本地搜索

```dotenv
PUBLIC_SEARCH_PROVIDER=local
```

首次打开搜索面板时加载 `search.json`，适合直接使用。

## Pagefind

```dotenv
PUBLIC_SEARCH_PROVIDER=pagefind
```

正式构建自动生成分片索引，并移除 `search.json`。开发模式使用本地搜索，可用 `npm run build -- --local` 后预览构建验证 Pagefind。

## Algolia

在 `.env` 或部署变量中填写。

```dotenv
PUBLIC_SEARCH_PROVIDER=algolia
PUBLIC_ALGOLIA_APP_ID=你的应用ID
PUBLIC_ALGOLIA_INDEX_NAME=echo_posts
PUBLIC_ALGOLIA_SEARCH_KEY=只读搜索Key

# 只在本机或受保护的同步任务中使用
ALGOLIA_ADMIN_API_KEY=管理Key
SITE_URL=https://your-name.github.io/echo/
```

```bash
node scripts/sync-algolia.mjs
# 构建最新索引并替换目标 Algolia 索引全部记录
```

为博客使用专用索引。搜索 Key 和管理 Key 应分别填写，管理 Key 不得使用 `PUBLIC_` 前缀。发布新文章后重新同步。

GitHub Pages 工作流已传入公开 Algolia 变量，同步命令需在拥有管理 Key 的环境执行。
