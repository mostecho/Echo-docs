// Read the distributable template only, never a blogger's working configuration.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stageTheme } from '../../Echo-demo/scripts/stage-theme.mjs';
import { editor } from '../../Echo-demo/scripts/settings/model.mjs';

const output = 'docs/pages/configuration/fields.md';
const folder = mkdtempSync(join(tmpdir(), 'echo-doc-fields-'));
const code = value => '`' + value + '`';
const defaults = {
  'siteConfig.since': '创建日期',
  'footerConfig.startYear': '创建年份',
  'navConfig.menu': '[内建菜单](navigation.md)',
  'authorConfig.social': 'RSS',
};
function describe(f) {
  const value = defaults[f.id] ?? (f.value === '' ? '留空'
    : code(Array.isArray(f.value) ? JSON.stringify(f.value) : f.value));
  const limits = f.choices ? Object.keys(f.choices).map(code).join(' / ')
    : f.min != null ? (f.max == null ? '≥ ' + f.min : f.min + '–' + f.max) : '';
  const hint = f.hint.replace(/^默认(关闭| 0)，/, '').replace(/^允许 1 到 60 秒。$/, '');
  return ['默认 ' + value, limits, hint].filter(Boolean).join('　');
}

try {
  stageTheme(folder);
  const { version } = JSON.parse(readFileSync(join(folder, 'package.json')));
  const install = readFileSync('docs/pages/getting-started/install.md', 'utf8');
  if (!install.includes('create-astro-echo.tgz?v=' + version + '"')) throw Error('安装地址与主题版本不一致');
  const { fields, issues } = editor(folder).read();
  if (issues.length || fields.some(f => f.value === undefined)) throw Error('模板字段校验失败');
  const parts = [
    '# 字段索引',
    '按[配置面板](panel.md)分组，列出空白博客的 ' + fields.length + ' 项设置。使用文档搜索可直接定位字段。',
  ];
  for (const [name, items] of Object.entries(Object.groupBy(fields, f => f.section))) {
    parts.push('## ' + name);
    let file;
    for (const f of items) {
      const path = '<small' + (file === f.file ? '' : ' class="first"') + '>' + code(f.file) + '</small>';
      parts.push('### ' + f.label + ' ' + code(f.id), describe(f) + ' ' + path);
      file = f.file;
    }
  }
  const markdown = parts.join('\n\n') + '\n';
  if (process.argv.includes('--check')) {
    if (readFileSync(output, 'utf8') !== markdown) throw Error('字段索引与模板不一致，请运行 node scripts/fields.mjs');
  } else writeFileSync(output, markdown);
} finally {
  rmSync(folder, { recursive: true, force: true });
}
