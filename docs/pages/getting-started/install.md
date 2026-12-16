# 安装

## 检查 Node.js

安装 [Node.js](https://nodejs.org/)，版本至少为 **22.23.4**，推荐使用满足要求的 LTS 版本。npm 会随 Node.js 安装。用哪个终端启动项目，就在哪个终端检查版本。

```bash
node --version
npm --version
```

如果 VS Code 显示的版本较旧，见 [Node 版本问题](../help/troubleshooting.md#node-版本不满足要求)。

## 创建博客

在你存放项目的目录执行。Echo 模板已包含 Astro 和主题配置。可以把 `my-blog` 换成你想用的目录名。

```bash {1}
npm create astro@5.3.3 my-blog -- --template mostecho/Echo-demo --no-install --no-git --yes
cd my-blog
npm ci # 按模板提供的 package-lock.json 安装依赖
```

也可在 [Echo 主题仓库](https://github.com/mostecho/Echo-demo) 选择 **Code → Download ZIP**。解压后用 VS Code 打开包含 `package.json` 的目录，在该目录的终端执行 `npm ci`。从另一台电脑拷贝项目时，保留源码和锁文件，在目标电脑重新安装依赖。

## 本地预览

```bash
npm run setup   # 选填。按提示修改名称、作者、简介和主色
npm run dev     # 在浏览器打开终端显示的地址，默认 http://localhost:4331/
```

保持终端运行，保存文件后浏览器会更新。按 `Ctrl+C` 停止。正式站点地址在部署时设置，本地开发可以留空。

接下来可以 [写第一篇文章](first-blog.md)，也可以 [迁移已有博客](migrate.md)。
