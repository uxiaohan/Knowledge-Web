/* 卡片渲染 + 搜索 + 主题切换 + 侧栏子分类展开 */
(async function () {
  const res = await fetch('catalog.json');
  const { meta, data } = await res.json();

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const ARROW = '<svg class="t-faint h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7V17" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

  function cardHTML(it) {
    const m = meta[it.name] || { icon: 'book1', grad: 'from-emerald-400 to-teal-500' };
    const ready = it.url && /^https?:\/\//.test(it.url);
    const open = ready
      ? `<a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer"`
      : `<a href="javascript:void(0)" data-pending="1"`;
    return `${open} class="card card-hover card-shine group relative flex flex-col gap-3 p-4" resource-name="${esc(it.name)}" resource-category="${esc(it.cat)}">`
      + `<div class="flex items-start gap-3">`
      + `<div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${m.grad} p-0.5 shadow-lg transition group-hover:scale-110">`
      + `<div class="favicon-inner flex h-full w-full items-center justify-center rounded-[10px]">`
      + `<svg width="22" height="22" class="rounded" aria-hidden="true" focusable="false"><use href="svg-sprite.svg#${esc(m.icon)}"></use></svg></div></div>`
      + `<div class="min-w-0 flex-1"><div class="flex items-center gap-1.5">`
      + `<span class="t-primary truncate font-semibold transition group-hover:text-indigo-500">${esc(it.name)}</span>${ARROW}</div>`
      + `<p class="t-muted mt-1 line-clamp-2 text-sm leading-relaxed">${esc(it.desc)}</p></div></div></a>`;
  }

  // 按 data 顺序灌进每个 [data-grid]
  const grids = document.querySelectorAll('[data-grid]');
  let gi = 0;
  for (const c of data.categories) {
    for (const s of c.subs) {
      const g = grids[gi++];
      if (g) g.innerHTML = s.items.map(cardHTML).join('');
    }
  }

  // 搜索
  const q = document.getElementById('q');
  q.addEventListener('input', () => {
    const kw = q.value.trim().toLowerCase();
    document.querySelectorAll('main a.card').forEach(a => {
      const hit = !kw || a.textContent.toLowerCase().includes(kw);
      a.style.display = hit ? '' : 'none';
    });
    document.querySelectorAll('main section[id^="sub-"]').forEach(sec => {
      const vis = [...sec.querySelectorAll('a.card')].some(a => a.style.display !== 'none');
      sec.style.display = vis ? '' : 'none';
    });
    document.querySelectorAll('main section[id^="cat-"]').forEach(sec => {
      const vis = [...sec.querySelectorAll('a.card')].some(a => a.style.display !== 'none');
      sec.style.display = vis ? '' : 'none';
    });
  });

  // 侧栏子分类展开/收起
  document.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.toggle;
      const kids = document.querySelectorAll(`.nav-child[data-parent="${id}"]`);
      const open = kids.length && kids[0].style.display !== 'none';
      kids.forEach(k => { k.style.display = open ? 'none' : ''; });
      const svg = btn.querySelector('svg');
      if (svg) svg.style.transform = open ? '' : 'rotate(90deg)';
    });
  });

  // 主题
  const themeBtn = document.getElementById('theme');
  const icoSun = document.getElementById('ico-sun');
  const icoMoon = document.getElementById('ico-moon');
  function renderIco() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (icoSun) icoSun.style.display = dark ? 'none' : '';
    if (icoMoon) icoMoon.style.display = dark ? '' : 'none';
  }
  renderIco();
  themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
    renderIco();
  });

  // 占位卡片不跳转
  document.querySelectorAll('a[data-pending]').forEach(a =>
    a.addEventListener('click', e => e.preventDefault()));

  // 移动端侧栏 + 遮罩
  const burger = document.getElementById('burger'), side = document.getElementById('side'), mask = document.getElementById('mask');
  const closeSide = () => {
    side.classList.add('-translate-x-full');
    if (mask) mask.style.display = 'none';
    document.body.style.overflow = '';
  };
  const openSide = () => {
    side.classList.remove('-translate-x-full');
    if (mask) mask.style.display = '';
    document.body.style.overflow = 'hidden';
  };
  if (burger) burger.addEventListener('click', () => {
    side.classList.contains('-translate-x-full') ? openSide() : closeSide();
  });
  if (mask) mask.addEventListener('click', closeSide);
  document.querySelectorAll('#side a').forEach(a => a.addEventListener('click', () => {
    if (innerWidth < 1024) closeSide();
  }));
  addEventListener('resize', () => { if (innerWidth >= 1024) closeSide(); });
})();
