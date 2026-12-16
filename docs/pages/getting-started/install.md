# 安装

## 检查 Node.js

安装 [Node.js](https://nodejs.org/)，版本至少为 **22.23.4**，推荐使用满足要求的 LTS 版本。npm 会随 Node.js 安装。用哪个终端启动项目，就在哪个终端检查版本。

```bash
node --version
npm --version
```

如果 VS Code 显示的版本较旧，见 [Node 版本问题](../help/troubleshooting.md#node-版本不满足要求)。

## 创建博客

`Echo-demo` 是主题源码仓库，也是 [在线演示](/) 的来源。下面任选一种方式获取源码。

### 下载 ZIP

1. [下载 Echo-demo 源码压缩包](https://github.com/mostecho/Echo-demo/archive/refs/heads/main.zip)。
2. 解压后用 VS Code 打开包含 `package.json` 的文件夹，再打开终端。

### 用 Git 克隆

如果已安装 Git，在存放项目的目录运行。可以把 `my-blog` 换成自己的目录名。

```bash {1}
git clone https://github.com/mostecho/Echo-demo.git my-blog
cd my-blog
```

### 用 Astro 向导

```bash
npm create astro@5.3.3 -- --template mostecho/Echo-demo
```

按提示填写目录。创建完成后进入该目录。如果已选择安装依赖，可以跳过下面的 `npm ci`。

## 安装依赖并预览

```bash
npm ci          # 按 Echo-demo 提供的 package-lock.json 安装依赖
npm run setup   # 选填。按提示修改名称、作者、简介和主色
npm run dev     # 在浏览器打开终端显示的地址，默认 http://localhost:4331/
```

保持终端运行，保存文件后浏览器会更新。按 `Ctrl+C` 停止。正式站点地址在部署时设置，本地开发可以留空。

接下来可以 [写第一篇文章](first-blog.md)，也可以 [迁移已有博客](migrate.md)。
