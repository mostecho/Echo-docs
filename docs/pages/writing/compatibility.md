# 字段与地址

文章路径由 `slug`、`abbrlink`、文件相对路径依次决定。修改标题不会改变地址。

## 路径规则

| 文件或字段 | 生成路径 |
| --- | --- |
| `Hello World.md` | `/posts/hello-world/` |
| `notes/Astro.mdx` | `/posts/notes/astro/` |
| `slug: coast` | `/posts/coast/` |
| `abbrlink: '00123'` | `/posts/00123/` |

文件名会转为小写，空白替换为连字符，子目录保留。数字型 `slug` 需加引号。自定义地址应保持唯一，路径变化可设置[重定向](../deployment/old-links.md)。

## 字段优先级

| 首选字段 | 备用字段 | 规则 |
| --- | --- | --- |
| `date` | `published` | 至少填写一项 |
| `updated` | `lastmod` | 最后更新日期 |
| `cover` | `image` | 文章封面 |
| `category` | `categories` | 数组只取第一项 |
| `comments` | `comment` | 同时填写时 `comments` 优先 |

`pinned: true` 或非零 `sticky` 均会置顶。数字 `sticky` 同时决定排列权重。
