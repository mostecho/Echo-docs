# 图库页

图库可以用瀑布流或分组相册展示照片。新站默认关闭，在 `src/data/gallery.ts` 中将 `galleryConfig.enable` 改为 `true` 后，访问 `/gallery/` 查看效果。

## 添加照片

```bash
# 将 jpg / jpeg / png / webp / gif 放入 assets/gallery-originals/
node scripts/optimize-images.mjs
# 生成 public/photos/ 下三档 WebP 和 src/data/photos.json
```

三档图片宽度上限分别为 520、1280、2400 像素，小图保持原尺寸，自动纠正方向。发布内容使用 WebP，原图目录独立保存。

## 修改照片说明

编辑 `src/data/photos.json` 中现有条目的四个说明字段。下面的 JSONC 用注释说明用途，实际 JSON 文件需去掉注释。

```jsonc {7-10}
{
  "id": "由脚本生成",       // 保留
  "file": "原文件名.jpg",   // 保留
  "w": 1600,               // 保留
  "h": 1000,               // 保留
  "color": "#445566",       // 保留
  "title": "海边散步",      // 照片标题
  "artist": "Echo",         // 作者或来源
  "album": "旅行",          // 相册分组
  "desc": "傍晚的海岸线",   // 说明文字
  "sourceHash": "由脚本生成" // 保留
}
```

重复运行脚本会保留 `title / artist / album / desc`，原图变化或衍生图缺失时重新生成对应文件。

## 布局与相册介绍

修改 `src/data/gallery.ts` 中的同名对象和相册介绍，保留文件已有的导入、类型定义及 `getGallery()`。

```ts {6}
export const galleryConfig = {
  enable: true, // false 关闭页面和内建导航
  title: '图库',
  description: '用照片记录。',
  icon: 'images' as IconKey,
  layout: 'wall' as 'wall' | 'albums', // wall 瀑布流 / albums 相册分组
};

export const ALBUM_DESC: Record<string, string> = {
  旅行: '沿途收集的风景。', // 名称与 photos.json 的 album 完全一致
};
```

该脚本只处理图库原图，文章图片放进 `public/` 后按正文路径引用。查看 [图库](/gallery/)。
