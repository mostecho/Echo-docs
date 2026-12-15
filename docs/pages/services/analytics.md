# 统计

修改 `src/config.ts` 的 `analyticsConfig`，每个服务有独立开关。填写环境变量后，还需把对应 `enable` 改为 `true`。

## 页面阅读量

```ts
busuanzi: {
  enable: true,
  endpoint: 'https://busuanzi.ibruce.info/busuanzi', // 需支持 JSONP 回调
  sitePv: true, // 页脚总访问量
  siteUv: true, // 页脚访客数
  pagePv: true, // 文章阅读量
},
```

## 第三方统计

以下字段位于同一 `analyticsConfig` 对象，按需启用。

```ts
umami: {
  enable: true,
  src: env('PUBLIC_UMAMI_SRC', 'https://cloud.umami.is/script.js'),
  websiteId: env('PUBLIC_UMAMI_ID'),
},
plausible: {
  enable: false,
  domain: env('PUBLIC_PLAUSIBLE_DOMAIN'),
  src: 'https://plausible.io/js/script.js',
},
ga4: {
  enable: false,
  measurementId: env('PUBLIC_GA4_ID'),
},
baidu: {
  enable: false,
  id: env('PUBLIC_BAIDU_ID'),
},
clarity: {
  enable: false,
  id: env('PUBLIC_CLARITY_ID'),
},
```

```dotenv
PUBLIC_UMAMI_SRC=https://cloud.umami.is/script.js
PUBLIC_UMAMI_ID=后台提供的Website-ID
PUBLIC_PLAUSIBLE_DOMAIN=your-domain.com
PUBLIC_GA4_ID=G-XXXXXXXXXX
PUBLIC_BAIDU_ID=hm.js后面的ID
PUBLIC_CLARITY_ID=项目ID
```

正式构建才启用统计。关闭的服务不发出请求。GitHub Actions 需要显式传入变量，当前工作流包含 Umami，其余变量的添加方式见 [GitHub Pages](../deployment/github-pages.md)。
