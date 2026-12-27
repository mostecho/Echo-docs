# 第一次建站

[安装完成](install.md)后，保留运行预览的终端。下面用一篇名为「你好，Echo」的文章，走一遍从改资料到发布的过程。

## 换成自己的资料

在 VS Code 的终端区域点 **＋**，在博客根目录 `my-blog` 再开一个终端。两个终端都应位于含有 `package.json` 的文件夹。

```bash npm
npm run config
```

```bash pnpm
pnpm run config
```

1. 打开终端给出的面板地址，通常是 `http://127.0.0.1:4399/`。
2. 进入「站点与作者」，填写站点名称、作者昵称和简介。
3. 把头像放到 `public/avatar.webp`，在面板中选择它。暂时没有头像可以留空。
4. 点「检查并保存」，核对改动后确认。回到博客首页，检查标题和作者卡。

在**运行面板的终端**按 `Ctrl+C` 退出面板，保持预览窗口运行。更多选项见[配置面板](../configuration/panel.md)。

## 写第一篇文章

在刚才的终端中执行以下命令。已有 `hello.md` 时直接编辑它，或把命令里的 `hello` 换成新文件名。

```bash npm
npm run new-post -- hello --title "你好，Echo" --category 随笔
```

```bash pnpm
pnpm run new-post hello --title "你好，Echo" --category 随笔
```

打开 `src/content/posts/hello.md`。保留文件开头两行 `---` 之间的资料，在第二行分隔符下方写正文。

```markdown
今天，我给自己的文章找到了一个新家。

## 接下来想写的事

- 最近读完的书
- 第一次带相机出门的经历
```

保存后打开博客首页，点「你好，Echo」就能阅读。默认地址是 `http://localhost:4331/posts/hello/`。文件名决定默认网址，改标题可以保留原地址。

## 让第一篇文章出现在首页

普通文章会自动列在首页。想让它显示在顶部大卡片里，把下面这行加在两行 `---` **之间**。

```yaml
pinned: true
```

首页没有文章时，检查文件是否保存在自己的博客目录，再看有没有设置 `home: false` 或 `hidden: true`。发布前还要去掉 `draft: true`。详见[文章可见性](../writing/visibility.md)。

添加摘要、照片和标签见[新建文章](../writing/create.md)。想试试折叠、视频和图表，可以从[组件实演](/posts/components/)复制写法。

## 检查并发布

在运行预览的终端按 `Ctrl+C`，然后检查站点。

```bash npm
npm run verify
```

```bash pnpm
pnpm run verify
```

检查通过后，按 [GitHub Pages 教程](../deployment/github-pages.md)发布。下次写作时进入 `my-blog`，只需重新运行 `npm run dev` 或 `pnpm run dev`。
