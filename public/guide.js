'use strict';

const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('#theme');
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
function syncTheme() {
  const label = dark() ? '切换到浅色模式' : '切换到深色模式';
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
}
themeButton.onclick = () => {
  root.dataset.theme = dark() ? 'light' : 'dark';
  try { localStorage.setItem('echo-docs-theme', root.dataset.theme); } catch {}
  syncTheme();
};
systemTheme.addEventListener('change', syncTheme);
syncTheme();

const sidebar = document.querySelector('.sidebar');
const toggle = document.querySelector('#toggle');
const mobile = matchMedia('(max-width: 780px)');
const currentPage = sidebar.querySelector('[aria-current]');
const chapters = document.querySelector('#chapters');
const content = document.querySelector('#content');
const sections = [...chapters.querySelectorAll('details')];
try {
  const closed = JSON.parse(sessionStorage.getItem('echo-closed') || '[]');
  for (const section of sections) {
    if (closed.includes(section.querySelector('summary').textContent) && !section.contains(currentPage))
      section.open = false;
  }
} catch {}
// Persist the native disclosure state before a following navigation can interrupt it.
new MutationObserver(() => {
  const closed = sections.filter(s => !s.open).map(s => s.querySelector('summary').textContent);
  try { sessionStorage.setItem('echo-closed', JSON.stringify(closed)); } catch {}
}).observe(chapters, { subtree: true, attributeFilter: ['open'] });

function showMenu(open) {
  sidebar.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  content.inert = open;
  if (open) {
    currentPage.closest('details').open = true;
    currentPage.focus({ preventScroll: true });
    currentPage.scrollIntoView({ block: 'nearest' });
  }
}
toggle.onclick = () => showMenu(!sidebar.classList.contains('open'));
sidebar.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) showMenu(false);
});
mobile.addEventListener('change', () => showMenu(false));
if (!mobile.matches) currentPage?.scrollIntoView({ block: 'nearest' });
document.addEventListener('click', event => {
  if (sidebar.classList.contains('open') && !toggle.contains(event.target) && !sidebar.contains(event.target)) showMenu(false);
});
document.querySelector('.mobile-outline')?.addEventListener('click', event => {
  if (event.target.closest('a')) event.currentTarget.open = false;
});

// Narrow screens stack values below each row key. Keep the column names.
for (const table of document.querySelectorAll('article table')) {
  const headings = table.tHead?.rows[0]?.cells;
  if (!headings || headings.length < 3) continue;
  for (const row of table.tBodies[0].rows) {
    for (const cell of [...row.cells].slice(1)) cell.dataset.label = headings[cell.cellIndex].textContent;
  }
}

const modal = document.querySelector('#doc-search');
const field = modal.querySelector('input');
const results = document.querySelector('#results');
const searchButton = document.querySelector('.search-button');
if (/Mac|iPhone|iPad/.test(navigator.platform)) searchButton.querySelector('kbd').textContent = '⌘ K';
let pages;
let pending;
function message(text) {
  const p = document.createElement('p');
  p.textContent = text;
  results.replaceChildren(p);
}

async function openSearch() {
  showMenu(false);
  modal.showModal();
  field.focus();
  field.select();
  if (pages) return search();
  message('正在加载文档索引…');
  try {
    pending ??= fetch(modal.dataset.index).then(response => {
      if (!response.ok) throw Error('Search unavailable');
      return response.json();
    });
    pages = await pending;
    search();
  } catch {
    pending = null;
    message('暂时无法加载搜索。可以使用文档目录，或重新打开搜索重试。');
  }
}

function match(page, words) {
  const title = page.title.toLowerCase();
  let best;
  for (const section of page.sections) {
    const heading = section.heading.toLowerCase();
    const text = section.text.toLowerCase();
    let score = 0;
    let at = -1;
    for (const word of words) {
      const index = text.indexOf(word);
      if (at < 0 && index >= 0) at = index;
      if (title === word) score += 12;
      else if (title.includes(word)) score += 8;
      else if (heading.includes(word)) score += 6;
      else if (index >= 0) score += 3;
      else if (page.group.includes(word)) score++;
      else { score = -1; break; }
    }
    if (score < 0 || (best && score <= best.score)) continue;
    const start = Math.max(0, at - 20);
    best = { page, section, score, snippet: (start ? '…' : '') + section.text.slice(start, start + 86) };
    if (!words.length) break;
  }
  return best;
}

function highlight(container, text, words) {
  let rest = text;
  while (rest && words.length) {
    const lower = rest.toLowerCase();
    let start = rest.length, length = 0;
    for (const word of words) {
      const pos = lower.indexOf(word);
      if (pos >= 0 && pos < start) { start = pos; length = word.length; }
    }
    if (!length) break;
    const mark = document.createElement('mark');
    mark.textContent = rest.slice(start, start + length);
    container.append(rest.slice(0, start), mark);
    rest = rest.slice(start + length);
  }
  container.append(rest);
}

function search() {
  if (!pages) return;
  const words = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = pages.map(page => match(page, words)).filter(Boolean).sort((a, b) => b.score - a.score);
  results.replaceChildren();
  results.scrollTop = 0;
  for (const { page, section, snippet } of hits.slice(0, words.length ? 16 : 6)) {
    const link = document.createElement('a');
    link.href = page.href + (section.anchor ? '#' + encodeURIComponent(section.anchor) : '');
    const group = document.createElement('small');
    group.textContent = page.group;
    link.append(group);
    highlight(link, page.title + (section.heading ? ' › ' + section.heading : ''), words);
    if (words.length) {
      const summary = document.createElement('span');
      highlight(summary, snippet, words);
      link.append(summary);
    }
    results.append(link);
  }
  if (!hits.length) message('没有找到相关内容。试试“封面”“草稿”或“部署”。');
}

searchButton.onclick = openSearch;
modal.querySelector('[data-close]').onclick = () => modal.close();
modal.onclick = event => {
  const link = event.target.closest('a');
  if (link) {
    modal.close();
    if (link.href === location.href) openLinkedExample();
  }
  if (event.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) modal.close();
};
field.oninput = search;
modal.onkeydown = event => {
  if (event.isComposing || event.target.closest('button')) return;
  const first = results.querySelector('a');
  if (!first) return;
  if (event.target === field && event.key === 'Enter') {
    event.preventDefault();
    first.click();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const down = event.key === 'ArrowDown';
    const next = event.target === field ? (down ? first : results.lastElementChild)
      : down ? event.target.nextElementSibling : event.target.previousElementSibling;
    (next || field).focus();
  }
};
addEventListener('keydown', event => {
  if (event.isComposing || document.querySelector('.lightbox[open]')) return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (modal.open) modal.close(); else openSearch();
  } else if (event.key === 'Escape' && sidebar.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  } else if (event.key === '/' && !modal.open && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    openSearch();
  }
});

// Group only explicitly paired fences. Without JS both commands remain readable.
let manager = 'npm';
try { if (localStorage.getItem('echo-pm') === 'pnpm') manager = 'pnpm'; } catch {}
const managerGroups = [];
function selectManager(value) {
  manager = value;
  for (const group of managerGroups) {
    for (const { tab, pre } of group) {
      const active = pre.dataset.pm === manager;
      pre.hidden = !active;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
  }
}

function managerTabs(panels) {
  const list = document.createElement('div');
  list.className = 'manager';
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', '包管理器');
  const group = panels.map(pre => {
    const tab = document.createElement('button');
    const name = pre.dataset.pm;
    tab.type = 'button';
    tab.textContent = name;
    tab.id = 'tab-' + managerGroups.length + '-' + name;
    tab.setAttribute('role', 'tab');
    pre.id = tab.id + '-code';
    pre.setAttribute('role', 'tabpanel');
    pre.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', pre.id);
    tab.onclick = () => {
      selectManager(name);
      try { localStorage.setItem('echo-pm', name); } catch {}
    };
    list.append(tab);
    return { tab, pre };
  });
  list.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? list.firstChild : event.key === 'End' ? list.lastChild
      : group.find(item => item.tab !== event.target).tab;
    next.click();
    next.focus();
  };
  managerGroups.push(group);
  return list;
}

function copyButton(wrapper) {
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy';
  copy.setAttribute('aria-live', 'polite');
  copy.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h10a1 1 0 0 1 1 1v1"/></svg><span>复制</span>';
  const label = copy.lastChild;
  let reset;
  copy.onclick = async () => {
    const code = wrapper.querySelector('pre:not([hidden]) code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = '已复制';
    } catch {
      getSelection()?.selectAllChildren(code);
      label.textContent = '请手动复制';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { label.textContent = '复制'; }, 1800);
  };
  return copy;
}

for (const pre of content.querySelectorAll('pre')) {
  if (pre.closest('.code-block') || !pre.querySelector('code')) continue;
  const next = pre.nextElementSibling;
  const paired = pre.dataset.pm === 'npm' && next?.dataset.pm === 'pnpm';
  const panels = paired ? [pre, next] : [pre];
  const wrapper = document.createElement('div');
  wrapper.className = 'code-block';
  pre.before(wrapper);
  const head = document.createElement('div');
  head.className = 'code-head';
  const label = paired ? managerTabs(panels) : document.createElement('span');
  if (!paired) label.textContent = pre.dataset.language || 'text';
  for (const block of panels) block.tabIndex = 0;
  head.append(label, copyButton(wrapper));
  wrapper.append(head, ...panels);
}
selectManager(manager);

const preview = document.querySelector('.preview');
if (preview) {
  const views = preview.querySelectorAll('.views a');
  const shot = preview.querySelector('.shot');
  const thumbnail = shot.querySelector('img');
  const zoom = preview.querySelector('.zoom');
  const box = preview.querySelector('dialog');
  const full = box.querySelector('img');
  zoom.hidden = false;
  for (const view of views) {
    view.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      for (const a of views) a.removeAttribute('aria-current');
      view.setAttribute('aria-current', 'true');
      shot.href = view.href;
      shot.classList.toggle('phone', view.dataset.view === 'mobile');
      thumbnail.src = view.href;
      thumbnail.alt = view.dataset.alt;
    };
  }
  zoom.onclick = shot.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    full.src = shot.href;
    full.alt = thumbnail.alt;
    box.showModal();
  };
  box.onclick = () => box.close();
}

function openLinkedExample() {
  // Fragment targeting can run after deferred scripts on an initial page load.
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (!target?.matches('article details')) return;
  target.open = true;
  target.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', openLinkedExample);
openLinkedExample();

const outline = [...document.querySelectorAll('.outline nav a')].map(link => ({
  link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
})).filter(item => item.heading);
for (const { link, heading } of outline) {
  const marker = document.createElement('a');
  marker.href = link.hash;
  marker.className = 'permalink';
  marker.textContent = '#';
  marker.setAttribute('aria-label', '定位到' + heading.textContent);
  heading.append(marker);
}
const back = document.querySelector('.to-top');
const wide = matchMedia('(min-width: 1181px)');
let selected;
let queued = false;
function track() {
  queued = false;
  if (!wide.matches || !outline.length) return;
  back.classList.toggle('visible', scrollY > 320);
  let left = 0, right = outline.length;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (outline[mid].heading.getBoundingClientRect().top <= 104) left = mid + 1;
    else right = mid;
  }
  const last = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const link = outline[last ? outline.length - 1 : Math.max(0, left - 1)].link;
  if (link === selected) return;
  selected?.removeAttribute('aria-current');
  selected = link;
  link.setAttribute('aria-current', 'location');
  const box = link.closest('.outline');
  if (link.offsetTop < box.scrollTop || link.offsetTop + link.offsetHeight > box.scrollTop + box.clientHeight)
    box.scrollTop = link.offsetTop - box.clientHeight / 2;
}
addEventListener('scroll', () => {
  if (queued || !wide.matches) return;
  queued = true;
  requestAnimationFrame(track);
}, { passive: true });
addEventListener('resize', track);
track();
