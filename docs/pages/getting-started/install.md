# 安装 Echo

需要 [Node.js](https://nodejs.org/) 22.23.4 或更高版本。包管理器支持 npm 和 [pnpm 11](https://pnpm.io/installation)。

## 创建博客

```bash npm
npx "https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz?v=0.1.19" init my-blog
cd my-blog
npm run dev
```

```bash pnpm
npx "https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz?v=0.1.19" init my-blog --pm pnpm
cd my-blog
pnpm run dev
```

安装器创建空白博客并安装依赖。目标目录须为空或尚未创建，省略 `my-blog` 时使用当前目录。开发端口默认为 `4331`。

## 初始化选项

在 `init my-blog` 后追加 `--title "山海之间" --name "南屿" --hue 188`，可同时完成[站点配置](first-blog.md)。

| 参数 | 作用 | 默认值 |
| --- | --- | --- |
| `--title` | 站点名称 | Echo |
| `--name` | 作者昵称 | 我 |
| `--bio` | 个人简介 | 留空 |
| `--hue` | 主色色相，整数 0–360 | `32` |
| `--pm` | 选择 `npm` 或 `pnpm` | 跟随启动工具 |
| `--no-install` | 仅生成文件 | 自动安装依赖 |

依赖下载中断时，在生成的目录执行 `npm install` 或 `pnpm install` 即可续装。

## 常用命令

| 用途 | npm | pnpm |
| --- | --- | --- |
| [配置面板](../configuration/panel.md) | `npm run config` | `pnpm run config` |
| [新建文章](../writing/create.md) | `npm run new-post -- notes` | `pnpm run new-post notes` |
| 配置检查 | `npm run doctor` | `pnpm run doctor` |
| 检查并构建本地预览 | `npm run verify` | `pnpm run verify` |
| 预览构建结果 | `npm run preview` | `pnpm run preview` |
| [正式构建](../deployment/hosting.md) | `npm run build` | `pnpm run build` |

## 其他安装方式

<details id="使用独立-zip">
<summary>独立 ZIP</summary>

下载 [echo-theme.zip](https://mostecho.github.io/Echo-demo/downloads/echo-theme.zip)（[SHA256](https://mostecho.github.io/Echo-demo/downloads/SHA256SUMS)），解压后在 `echo-theme/` 执行。

```bash npm
npm install
npm run dev
```

```bash pnpm
pnpm install
pnpm run dev
```

使用 pnpm 时移除 ZIP 中的 `package-lock.json`，提交 `pnpm-lock.yaml` 和 `pnpm-workspace.yaml`。ZIP 的建站日期为打包日期，可在面板调整。

</details>

<details id="从源码创建">
<summary>从 Echo-demo 源码创建</summary>

[Echo-demo](https://github.com/mostecho/Echo-demo) 包含演示内容。`create` 在同级目录生成独立站点。

```bash npm
git clone https://github.com/mostecho/Echo-demo.git
cd Echo-demo
npm install
npm run create -- init ../my-blog
```

```bash pnpm
git clone https://github.com/mostecho/Echo-demo.git
cd Echo-demo
pnpm install
pnpm run create init ../my-blog --pm pnpm
```

</details>
