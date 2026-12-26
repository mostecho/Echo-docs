'use strict';

const sidebar = document.querySelector('.sidebar');
const toggle = document.querySelector('#toggle');
const mobile = matchMedia('(max-width: 780px)');
const currentPage = sidebar.querySelector('[aria-current]');
function showMenu(open) {
  sidebar.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (open) {
    currentPage?.focus({ preventScroll: true });
    currentPage?.scrollIntoView({ block: 'nearest' });
  }
}
toggle.onclick = () => showMenu(!sidebar.classList.contains('open'));
sidebar.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) showMenu(false);
});
mobile.addEventListener('change', () => showMenu(false));
if (!mobile.matches) currentPage?.scrollIntoView({ block: 'nearest' });
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && !sidebar.contains(event.target)) showMenu(false);
});
document.querySelector('.mobile-outline')?.addEventListener('click', event => {
  if (event.target.closest('a')) event.currentTarget.open = false;
});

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
    link.append(group, page.title + (section.heading ? ' › ' + section.heading : ''));
    if (words.length) {
      const summary = document.createElement('span');
      summary.textContent = snippet;
      link.append(summary);
    }
    results.append(link);
  }
  if (!hits.length) message('没有找到相关内容。试试“封面”“草稿”或“部署”。');
}

searchButton.onclick = openSearch;
modal.querySelector('[data-close]').onclick = () => modal.close();
modal.onclick = event => {
  if (event.target.closest('a')) modal.close();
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
  if (event.isComposing) return;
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

for (const pre of document.querySelectorAll('pre')) {
  const code = pre.querySelector('code');
  if (!code) continue;
  const wrapper = document.createElement('div');
  wrapper.className = 'code-block';
  pre.before(wrapper);
  const head = document.createElement('div');
  head.className = 'code-head';
  const lang = document.createElement('span');
  lang.textContent = pre.dataset.language || 'text';
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy';
  copy.textContent = '复制代码';
  copy.setAttribute('aria-live', 'polite');
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = '已复制';
    } catch {
      getSelection()?.selectAllChildren(code);
      copy.textContent = '已选中，请手动复制';
    }
    setTimeout(() => { copy.textContent = '复制代码'; }, 1800);
  };
  head.append(lang, copy);
  wrapper.append(head, pre);
}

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
const wide = matchMedia('(min-width: 1181px)');
let selected;
let queued = false;
function track() {
  queued = false;
  if (!wide.matches || !outline.length) return;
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
