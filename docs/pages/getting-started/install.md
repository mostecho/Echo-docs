# 安装 Echo

用安装器创建空白博客。旧站请看[升级与回退](upgrade.md)或[迁移博客](migrate.md)。

## 检查 Node.js

安装 [Node.js](https://nodejs.org/) **22.23.4 或更高版本**。npm 和 npx 随 Node.js 提供。在 VS Code 中打开存放博客的文件夹，选择「终端 → 新建终端」。

```bash
node --version
npm --version
```

如果版本过低，先[更新 Node.js](../help/troubleshooting.md#node-版本不满足要求)。第一次使用可以直接选 npm。习惯使用 pnpm 的读者请先[安装 pnpm 11](https://pnpm.io/installation)。

## 创建博客

在当前文件夹下新建 `my-blog`。可以替换成其他目录名，目标目录须为空或尚未创建。

```bash npm
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog
cd my-blog
npm run dev
```

```bash pnpm
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog --pm pnpm
cd my-blog
pnpm run dev
```

如果 npx 询问是否安装 `create-astro-echo`，核对下载地址后输入 `y` 并回车。两种方式都由 npx 启动安装器，选择 pnpm 时由 pnpm 安装博客依赖。

> 安装中断后，如果 `my-blog/package.json` 已经生成，进入该目录运行 `npm install` 或 `pnpm install` 补齐依赖，再启动预览。无需重新运行 `init`。

## 本地预览

打开终端显示的地址，通常是 `http://localhost:4331/`。看到「还没有文章」就表示安装成功。保持这个终端运行，接着[换头像、写第一篇文章](first-blog.md)。

- **结束预览**时按 `Ctrl+C`。下次进入 `my-blog`，运行 `npm run dev` 或 `pnpm run dev`。
- **端口被占用**时，运行 `npm run dev -- --port 4400` 或 `pnpm run dev --port 4400`，再打开 `http://localhost:4400/`。

## 其他安装方式

<details id="使用独立-zip">
<summary>下载独立 ZIP</summary>

下载 [echo-theme.zip](https://mostecho.github.io/Echo-demo/downloads/echo-theme.zip)，解压后进入包含 `package.json` 和 `echo-theme.json` 的目录。

```bash npm
npm install
npm run dev
```

```bash pnpm
pnpm install
pnpm run dev
```

使用 pnpm 时，提交生成的 `pnpm-lock.yaml`，保留 `pnpm-workspace.yaml`，移除解压时自带的 `package-lock.json`。GitHub 的「Download ZIP」包含演示文章，需要空白博客时请用本节的独立 ZIP。

</details>

<details id="先下载安装包">
<summary>先下载安装器，再从本地文件创建</summary>

也可以下载 [create-astro-echo.tgz](https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz) 和 [SHA256 校验值](https://mostecho.github.io/Echo-demo/downloads/SHA256SUMS)。在安装包所在目录运行 `npx ./create-astro-echo.tgz init my-blog`。用 pnpm 可在末尾加 `--pm pnpm`。这种方式仍需要联网安装项目依赖。

如果从其他目录启动 npx，文件路径前加 `file:`，例如 `npx file:../create-astro-echo.tgz init`。使用 `pnpm dlx` 执行本地包需要绝对路径，例如 macOS 或 Linux 可运行 `pnpm dlx "$PWD/create-astro-echo.tgz" init my-blog`。

</details>

<details id="从源码创建">
<summary>从 Echo-demo 源码创建</summary>

克隆 [Echo-demo](https://github.com/mostecho/Echo-demo) 得到带示例的演示站。已下载 [源码压缩包](https://github.com/mostecho/Echo-demo/archive/refs/heads/main.zip) 时，解压后进入含 `package.json` 的目录从第三行开始。

```bash {4}
git clone https://github.com/mostecho/Echo-demo.git
cd Echo-demo
npm install
npm run create -- ../my-blog
cd ../my-blog
npm run dev
```

第三行安装生成模板的工具，第四行在同级目录创建独立博客并安装依赖。使用支持 `init` 的源码时，要创建 pnpm 博客，可把第四行改成 `npm run create -- init ../my-blog --pm pnpm`，最后用 `pnpm run dev`。也可以在全新克隆中依次用 `pnpm install`、`pnpm run create init ../my-blog`。请在 `my-blog` 初始化自己的 Git 仓库，演示站可以单独保留用于对照[示例文章](/posts/components/)。

如果提示 `Missing script: "create"`，请检查终端是否在 Echo-demo 源码目录。生成的博客只包含日常使用的命令。

</details>

## 安装选项

| 场景 | 做法 |
| --- | --- |
| 在现有空目录初始化 | 安装包放在上一级目录，运行 `npx file:../create-astro-echo.tgz init` |
| 指定包管理器 | 加上 `--pm npm` 或 `--pm pnpm`，默认跟随 npx 或 pnpm dlx |
| 仅生成源码 | 在命令末尾加 `--no-install`，稍后进入博客目录运行对应的 `install` |
| 下载依赖中断 | 进入已生成的目录执行 `npm install` 或 `pnpm install`，不要重跑 `init` |
| 目标非空 | 换个目录，安装器会保留原文件，包括隐藏文件 |

## 常用命令

| 目的 | npm | pnpm |
| --- | --- | --- |
| 打开[配置面板](../configuration/panel.md) | `npm run config` | `pnpm run config` |
| 启动写作环境 | `npm run dev` | `pnpm run dev` |
| 创建文章 | `npm run new-post -- hello` | `pnpm run new-post hello` |
| 配置体检 | `npm run doctor` | `pnpm run doctor` |
| 完整检查和本地构建 | `npm run verify` | `pnpm run verify` |
| 仅构建本地预览 | `npm run build -- --local` | `pnpm run build --local` |
| 预览上一次构建 | `npm run preview` | `pnpm run preview` |
| 正式构建，需设置 `SITE_URL` | `npm run build` | `pnpm run build` |

## npm install 和 npm ci 怎么选

| 场景 | npm | pnpm |
| --- | --- | --- |
| 本地首次安装、主动调整依赖 | `npm install` | `pnpm install` |
| 部署、严格复现已提交的依赖 | `npm ci` | `pnpm install --frozen-lockfile` |
| 只修改文章或主题配置 | `npm run dev` | `pnpm run dev` |

`npm install` 在锁定版本满足项目要求时沿用它，依赖要求变动时可更新锁文件。`npm ci` 要求锁文件存在且与依赖清单一致，会先删除已有的 `node_modules/`，不会改写锁文件。适合自动构建或需要干净重装的时候。详见 [npm install](https://docs.npmjs.com/cli/v11/commands/npm-install/)、[npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) 和 [pnpm install](https://pnpm.io/cli/install)。

每个博客选一种包管理器。提交 `package.json` 和对应的锁文件，npm 用 `package-lock.json`，pnpm 用 `pnpm-lock.yaml` 并保留 `pnpm-workspace.yaml`。若使用 `--no-install`，在第一次部署前先完成本地安装并提交锁文件。

## 旧命令与维护工具

<details id="旧命令对照表">
<summary>从旧版升级，查看命令对照表</summary>

从 0.1.13 开始，日常操作用上面的命令即可。少用的维护工具可以直接交给 Node 运行，npm 和 pnpm 用户的写法相同。升级后若有自己编写的自动任务，检查是否用过左栏命令。

| 旧命令 | 当前写法 | 用途 |
| --- | --- | --- |
| `npm run setup` | `node scripts/setup.mjs` | 在终端设置站点信息，也可使用配置面板 |
| `npm run clean` | `node src/lib/echo-cli.mjs clean` | 清理本地构建和缓存 |
| `npm run images` | `node scripts/optimize-images.mjs` | 添加原图后更新[图库](../pages/gallery.md) |
| `npm run search:sync` | `node scripts/sync-algolia.mjs` | 仅在配置 Algolia 后同步索引 |
| `npm run theme:upgrade -- ../echo-theme` | `node scripts/upgrade.mjs ../echo-theme` | 预检[主题升级](upgrade.md) |

清理前先停止开发和预览服务。清理只会移除 `dist/`、`.astro/`、`node_modules/.astro/` 和 `node_modules/.vite/`，不会清除文章、配置、依赖、安装包或升级备份。清理后可以直接启动开发服务，静态预览前需要重新构建。

迁移旧脚本时，将 `npm run build:preview` 改为 `npm run build -- --local`，将 `npm run check` 改为 `npm exec -- astro check`。部署流程仍可使用 `npm run verify:production`。

</details>
