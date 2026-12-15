# 安装

需要 Node.js **22.23.4 或更高版本**。解压主题包，在项目根目录执行。

## 安装依赖

```bash
node --version
npm --version
npm ci
# 按锁文件安装，适合首次安装和重新安装
# 主动修改依赖时使用 npm install
```

跨系统迁移时传源码和锁文件，在目标系统重新安装依赖。

## 初始化

```bash
npm run setup
# 按提示填写站点名、作者、正式网址
npm run setup -- --help
# 查看可用参数
```

初始化后，资料见 [站点配置](../configuration/site.md)，部署地址保存在环境配置中。

## 预览与检查

```bash
npm run dev
# 打开 http://localhost:4331/

npm run check
# 检查 Astro 和 TypeScript
npm run verify
# 配置检查、类型检查、测试与本地预览构建
```

正式发布见 [GitHub Pages](../deployment/github-pages.md)。本地预览构建含禁止收录标记。
