(function () {
  if (window.__AI_INFRA_GLOBAL_SEARCH__) return;
  window.__AI_INFRA_GLOBAL_SEARCH__ = true;

  const ORIGIN = 'https://seanium.github.io';
  const HUB_BASE = location.hostname === 'seanium.github.io'
    ? '/ai-infra-learning-hub'
    : (location.pathname.includes('/ai-infra-learning-hub') ? '/ai-infra-learning-hub' : '');
  const PAGEFIND_URL = (location.hostname === 'seanium.github.io' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? `${HUB_BASE}/pagefind/pagefind.js`
    : `${ORIGIN}/ai-infra-learning-hub/pagefind/pagefind.js`;

  const REPO_TO_COURSE = {
    'stanford-cs149-cn': 'Stanford CS149',
    'cmu-15418-2026-cn': 'CMU 15-418 / 15-618',
    'gpu-triton-puzzles-interactive': 'GPU & Triton Puzzles',
    'cuda-programming-guide-cn': 'NVIDIA CUDA Programming Guide',
    'triton-tutorials-cn': 'Triton & Gluon Tutorials',
    'sgemm-cuda-cn': 'siboehm / SGEMM_CUDA',
    'gpu-mode-lectures-cn': 'GPU MODE Lectures',
    'mlc-modern-gpu-cn': 'MLC 2026: Modern GPU',
    'cmu-dlsys-2026-cn': 'CMU 10-414 / 714 DLSys',
    'mlc-book-cn': 'MLC Classic',
    'mit-65940-2026-cn': 'MIT 6.5940',
    'harvard-mlsysbook-cn': 'Harvard CS249r / MLSysBook',
    'scaling-book-cn': 'How To Scale Your Model',
    'ultrascale-playbook-cn': 'The Ultra-Scale Playbook',
    'smol-training-playbook-cn': 'The Smol Training Playbook',
    'stanford-cs336-2026-cn': 'Stanford CS336',
    'cmu-11868-2026-cn': 'CMU 11-868 LLM Systems',
    'nano-vllm-interactive': 'Nano-vLLM → vLLM V1',
    'zero-to-sglang-interactive': 'SGLang 源码精学',
    'stanford-cs349d-interactive': 'Stanford CS349D'
  };

  function detectCurrentCourse() {
    const seg = (location.pathname || '').split('/').filter(Boolean)[0] || '';
    return REPO_TO_COURSE[seg] || null;
  }

  function resolveUrl(rawUrl) {
    if (!rawUrl) return '#';
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) return rawUrl;
    const clean = rawUrl.startsWith('/') ? rawUrl : '/' + rawUrl;
    if (location.hostname === 'seanium.github.io') return clean;
    return ORIGIN + clean;
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectStyles() {
    if (document.getElementById('aigs-styles')) return;
    const style = document.createElement('style');
    style.id = 'aigs-styles';
    style.textContent = `
      .aigs-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(9, 9, 11, 0.48);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: min(10vh, 72px) 1rem 1.5rem;
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      }
      .aigs-backdrop[hidden] { display: none !important; }
      .aigs-dialog {
        width: 100%;
        max-width: 720px;
        max-height: calc(100vh - min(10vh, 72px) - 2rem);
        background: #ffffff;
        color: #09090b;
        border: 1px solid #e4e4e7;
        border-radius: 12px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.22);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-theme="dark"] .aigs-dialog {
        background: #111114;
        color: #fafafa;
        border-color: #27272a;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
      }
      .aigs-top {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.85rem 1rem;
        border-bottom: 1px solid #e4e4e7;
      }
      [data-theme="dark"] .aigs-top { border-bottom-color: #27272a; }
      .aigs-top svg { color: #71717a; flex-shrink: 0; }
      .aigs-input {
        flex: 1;
        min-width: 0;
        border: none;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 0.98rem;
        outline: none;
      }
      .aigs-input::placeholder { color: #a1a1aa; }
      .aigs-kbd {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 0.72rem;
        color: #71717a;
        border: 1px solid #e4e4e7;
        border-radius: 5px;
        padding: 0.14rem 0.42rem;
        cursor: pointer;
        background: transparent;
      }
      [data-theme="dark"] .aigs-kbd { border-color: #3f3f46; color: #a1a1aa; }
      .aigs-kbd:hover { color: inherit; }

      .aigs-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.55rem 1rem;
        border-bottom: 1px solid #e4e4e7;
        background: #fafafa;
        font-size: 0.78rem;
      }
      [data-theme="dark"] .aigs-bar {
        background: #16161a;
        border-bottom-color: #27272a;
      }
      .aigs-pills { display: flex; flex-wrap: wrap; gap: 0.3rem; align-items: center; }
      .aigs-pill {
        border: 1px solid #e4e4e7;
        background: #ffffff;
        color: #52525b;
        font: inherit;
        font-size: 0.75rem;
        padding: 0.2rem 0.55rem;
        border-radius: 5px;
        cursor: pointer;
        transition: all 0.12s;
      }
      [data-theme="dark"] .aigs-pill {
        border-color: #27272a;
        background: #111114;
        color: #a1a1aa;
      }
      .aigs-pill.active {
        border-color: #2563eb;
        color: #2563eb;
        background: rgba(37, 99, 235, 0.08);
        font-weight: 600;
      }
      [data-theme="dark"] .aigs-pill.active {
        border-color: #60a5fa;
        color: #60a5fa;
        background: rgba(96, 165, 250, 0.14);
      }
      .aigs-select {
        border: 1px solid #e4e4e7;
        background: #ffffff;
        color: #27272a;
        font: inherit;
        font-size: 0.75rem;
        padding: 0.22rem 0.5rem;
        border-radius: 5px;
        max-width: 210px;
        outline: none;
      }
      [data-theme="dark"] .aigs-select {
        border-color: #27272a;
        background: #111114;
        color: #e4e4e7;
      }

      .aigs-body {
        overflow-y: auto;
        padding: 0.75rem 1rem 1rem;
        flex: 1;
        min-height: 180px;
      }
      .aigs-status {
        font-size: 0.78rem;
        color: #71717a;
        margin: 0 0 0.6rem;
      }
      .aigs-empty {
        padding: 2.2rem 1rem;
        text-align: center;
        color: #71717a;
        font-size: 0.86rem;
        line-height: 1.7;
      }
      .aigs-item {
        border: 1px solid #e4e4e7;
        border-radius: 9px;
        padding: 0.75rem 0.9rem;
        margin-bottom: 0.6rem;
        background: #ffffff;
        transition: border-color 0.12s;
      }
      [data-theme="dark"] .aigs-item {
        border-color: #27272a;
        background: #141418;
      }
      .aigs-item:hover { border-color: #a1a1aa; }
      [data-theme="dark"] .aigs-item:hover { border-color: #52525b; }
      .aigs-item-meta {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.72rem;
        color: #71717a;
        margin-bottom: 0.25rem;
        flex-wrap: wrap;
      }
      .aigs-badge {
        border: 1px solid #e4e4e7;
        border-radius: 4px;
        padding: 0.05rem 0.38rem;
        font-size: 0.7rem;
        color: #52525b;
      }
      [data-theme="dark"] .aigs-badge { border-color: #27272a; color: #a1a1aa; }
      .aigs-item-title {
        display: block;
        font-size: 0.93rem;
        font-weight: 650;
        color: #09090b;
        text-decoration: none;
        line-height: 1.4;
        margin-bottom: 0.3rem;
      }
      [data-theme="dark"] .aigs-item-title { color: #fafafa; }
      .aigs-item-title:hover { color: #2563eb; text-decoration: underline; text-underline-offset: 3px; }
      [data-theme="dark"] .aigs-item-title:hover { color: #60a5fa; }
      .aigs-excerpt {
        margin: 0;
        font-size: 0.82rem;
        color: #52525b;
        line-height: 1.58;
        word-break: break-word;
      }
      [data-theme="dark"] .aigs-excerpt { color: #a1a1aa; }
      .aigs-excerpt mark, .aigs-sub-excerpt mark {
        background: rgba(37, 99, 235, 0.14);
        color: #1d4ed8;
        padding: 0 2px;
        border-radius: 3px;
        font-weight: 600;
      }
      [data-theme="dark"] .aigs-excerpt mark,
      [data-theme="dark"] .aigs-sub-excerpt mark {
        background: rgba(96, 165, 250, 0.22);
        color: #93c5fd;
      }
      .aigs-subs {
        margin-top: 0.5rem;
        padding-top: 0.45rem;
        border-top: 1px dashed #e4e4e7;
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      [data-theme="dark"] .aigs-subs { border-top-color: #27272a; }
      .aigs-sub {
        display: block;
        padding: 0.32rem 0.5rem;
        border-radius: 6px;
        text-decoration: none;
        background: #fafafa;
        transition: background-color 0.12s;
      }
      [data-theme="dark"] .aigs-sub { background: #1a1a20; }
      .aigs-sub:hover { background: #f4f4f5; }
      [data-theme="dark"] .aigs-sub:hover { background: #22222a; }
      .aigs-sub-title {
        font-size: 0.8rem;
        font-weight: 600;
        color: #2563eb;
        line-height: 1.35;
      }
      [data-theme="dark"] .aigs-sub-title { color: #60a5fa; }
      .aigs-sub-excerpt {
        font-size: 0.77rem;
        color: #52525b;
        line-height: 1.5;
        margin-top: 0.12rem;
      }
      [data-theme="dark"] .aigs-sub-excerpt { color: #a1a1aa; }
      .aigs-more {
        width: 100%;
        margin-top: 0.35rem;
        padding: 0.55rem;
        border: 1px solid #e4e4e7;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 0.82rem;
        cursor: pointer;
      }
      [data-theme="dark"] .aigs-more { border-color: #27272a; }
      .aigs-more:hover { background: rgba(127, 127, 127, 0.08); }
      .aigs-trigger-hub {
        display: inline-flex;
        align-items: center;
        gap: 0.38rem;
        padding: 0.3rem 0.62rem;
        border: 1px solid var(--line, #e4e4e7);
        border-radius: 7px;
        background: var(--bg-subtle, #fafafa);
        color: var(--ink-3, #71717a);
        font: inherit;
        font-size: 0.78rem;
        cursor: pointer;
        transition: color 0.14s, border-color 0.14s, background-color 0.14s;
      }
      .aigs-trigger-hub:hover {
        color: var(--ink, #09090b);
        border-color: var(--line-strong, #d4d4d8);
        background: var(--bg-hover, #f4f4f5);
      }
      .aigs-trigger-hub kbd {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.7rem;
        opacity: 0.8;
      }
      @media (max-width: 640px) {
        .aigs-backdrop { padding: 0.6rem; }
        .aigs-dialog { max-height: calc(100vh - 1.2rem); }
        .aigs-select { max-width: 100%; width: 100%; }
      }
    `;
    document.head.appendChild(style);
  }

  let pf = null;
  let pfPromise = null;
  async function loadPagefind() {
    if (pf) return pf;
    if (!pfPromise) {
      pfPromise = import(PAGEFIND_URL).then(async (mod) => {
        if (mod.options) {
          await mod.options({
            bundlePath: PAGEFIND_URL.replace(/pagefind\.js$/, '')
          });
        }
        if (mod.init) await mod.init();
        pf = mod;
        return mod;
      });
    }
    return pfPromise;
  }

  function createModal() {
    const currentCourse = detectCurrentCourse();
    const wrap = document.createElement('div');
    wrap.className = 'aigs-backdrop';
    wrap.id = 'aiInfraSearchModal';
    wrap.hidden = true;

    const courseOptions = Object.values(REPO_TO_COURSE)
      .map(name => `<option value="${escHtml(name)}">${escHtml(name)}</option>`)
      .join('');

    wrap.innerHTML = `
      <div class="aigs-dialog" role="dialog" aria-modal="true" aria-label="全局全文搜索">
        <div class="aigs-top">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="7" cy="7" r="4.8"></circle>
            <path d="M10.7 10.7L14.3 14.3" stroke-linecap="round"></path>
          </svg>
          <input type="search" class="aigs-input" placeholder="全局全文搜索（支持中英文、小节直达，如 SIMT / PagedAttention / 显存碎片）" autocomplete="off" />
          <button type="button" class="aigs-kbd" data-close>ESC</button>
        </div>
        <div class="aigs-bar">
          <div class="aigs-pills" data-edition-pills>
            <button type="button" class="aigs-pill active" data-ed="all">全部版本</button>
            <button type="button" class="aigs-pill" data-ed="精学版">精学版</button>
            <button type="button" class="aigs-pill" data-ed="译文版">译文版</button>
            ${currentCourse ? `<button type="button" class="aigs-pill" data-cur-course="${escHtml(currentCourse)}">仅看本课</button>` : ''}
          </div>
          <select class="aigs-select" aria-label="按课程筛选">
            <option value="">全部 20 门课程</option>
            ${courseOptions}
          </select>
        </div>
        <div class="aigs-body">
          <div class="aigs-empty">输入关键词即可跨全站 20 门课程全文检索，并直接定位到具体章节与小节锚点。</div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const input = wrap.querySelector('.aigs-input');
    const body = wrap.querySelector('.aigs-body');
    const select = wrap.querySelector('.aigs-select');
    const curBtn = wrap.querySelector('[data-cur-course]');
    let edition = 'all';
    let courseFilter = '';
    let activeResults = [];
    let renderedCount = 0;
    let searchSeq = 0;
    let timer = null;

    function syncCourseUI() {
      select.value = courseFilter;
      if (curBtn) curBtn.classList.toggle('active', Boolean(currentCourse && courseFilter === currentCourse));
    }

    function open(initialQuery) {
      wrap.hidden = false;
      document.body.style.overflow = 'hidden';
      loadPagefind().catch(() => {});
      if (typeof initialQuery === 'string' && initialQuery.trim()) {
        input.value = initialQuery.trim();
        runSearch();
      }
      setTimeout(() => { input.focus(); input.select(); }, 10);
    }

    function close() {
      wrap.hidden = true;
      document.body.style.overflow = '';
    }

    wrap.addEventListener('click', (e) => {
      if (e.target === wrap || e.target.closest('[data-close]')) close();
    });

    wrap.querySelectorAll('[data-ed]').forEach(btn => {
      btn.addEventListener('click', () => {
        edition = btn.dataset.ed;
        wrap.querySelectorAll('[data-ed]').forEach(b => b.classList.toggle('active', b === btn));
        runSearch();
      });
    });

    if (curBtn) {
      curBtn.addEventListener('click', () => {
        courseFilter = (courseFilter === currentCourse) ? '' : currentCourse;
        syncCourseUI();
        runSearch();
      });
    }

    select.addEventListener('change', () => {
      courseFilter = select.value;
      syncCourseUI();
      runSearch();
    });

    async function renderSlice(reset) {
      const batchSize = 10;
      const slice = activeResults.slice(renderedCount, renderedCount + batchSize);
      const dataList = await Promise.all(slice.map(r => r.data()));
      renderedCount += dataList.length;

      const htmlParts = dataList.map(d => {
        const meta = d.meta || {};
        const course = meta.course || '';
        const ed = meta.edition || '';
        const title = meta.title || d.url;
        const pageUrl = resolveUrl(d.url);
        const subs = (d.sub_results || [])
          .filter(sr => sr.url && sr.url !== d.url && sr.title && sr.title !== title)
          .slice(0, 3);
        const subsHtml = subs.length ? `
          <div class="aigs-subs">
            ${subs.map(sr => `
              <a class="aigs-sub" href="${escHtml(resolveUrl(sr.url))}">
                <div class="aigs-sub-title"># ${escHtml(sr.title)}</div>
                ${sr.excerpt ? `<div class="aigs-sub-excerpt">${sr.excerpt}</div>` : ''}
              </a>
            `).join('')}
          </div>
        ` : '';
        return `
          <div class="aigs-item">
            <div class="aigs-item-meta">
              ${course ? `<span>${escHtml(course)}</span>` : ''}
              ${ed ? `<span class="aigs-badge">${escHtml(ed)}</span>` : ''}
            </div>
            <a class="aigs-item-title" href="${escHtml(pageUrl)}">${escHtml(title)}</a>
            ${d.excerpt ? `<p class="aigs-excerpt">${d.excerpt}</p>` : ''}
            ${subsHtml}
          </div>
        `;
      }).join('');

      const oldMore = body.querySelector('.aigs-more');
      if (oldMore) oldMore.remove();
      if (reset) {
        body.innerHTML = `<p class="aigs-status">共找到 ${activeResults.length} 篇匹配页面</p>` + htmlParts;
      } else {
        body.insertAdjacentHTML('beforeend', htmlParts);
      }

      if (renderedCount < activeResults.length) {
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'aigs-more';
        more.textContent = `加载更多（剩余 ${activeResults.length - renderedCount} 篇）`;
        more.addEventListener('click', () => renderSlice(false));
        body.appendChild(more);
      }
    }

    async function runSearch() {
      const q = input.value.trim();
      const seq = ++searchSeq;
      if (!q) {
        body.innerHTML = `<div class="aigs-empty">输入关键词即可跨全站 20 门课程全文检索，并直接定位到具体章节与小节锚点。</div>`;
        return;
      }
      body.innerHTML = `<div class="aigs-empty">检索中...</div>`;
      try {
        const engine = await loadPagefind();
        const filters = {};
        if (edition !== 'all') filters['版本'] = edition;
        if (courseFilter) filters['课程'] = courseFilter;
        const res = await engine.search(q, Object.keys(filters).length ? { filters } : {});
        if (seq !== searchSeq) return;
        activeResults = res.results || [];
        renderedCount = 0;
        if (!activeResults.length) {
          body.innerHTML = `<div class="aigs-empty">未找到与「${escHtml(q)}」匹配的页面，可尝试更短关键词或切换筛选范围。</div>`;
          return;
        }
        await renderSlice(true);
      } catch (err) {
        if (seq !== searchSeq) return;
        body.innerHTML = `<div class="aigs-empty">搜索索引加载失败（${escHtml(err && err.message ? err.message : String(err))}）</div>`;
      }
    }

    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(runSearch, 150);
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (wrap.hidden) open(); else close();
      } else if (e.key === 'Escape' && !wrap.hidden) {
        close();
      }
    });

    return { open, close };
  }

  function mountTrigger(modal) {
    // 1. Hub page (.top-right)
    const hubRight = document.querySelector('.topbar .top-right');
    if (hubRight && !document.getElementById('aigsTriggerBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'aigsTriggerBtn';
      btn.className = 'aigs-trigger-hub';
      btn.title = '全局全文搜索 (⌘K)';
      btn.setAttribute('aria-label', '全局全文搜索');
      btn.innerHTML = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.6"></circle><path d="M10.5 10.5L14 14" stroke-linecap="round"></path></svg><span>全文搜索</span><kbd>⌘K</kbd>`;
      btn.addEventListener('click', () => modal.open());
      hubRight.insertBefore(btn, hubRight.firstChild);
      return;
    }

    // 2. Course site header (.site-header .header-right)
    const courseRight = document.querySelector('.site-header .header-right');
    if (courseRight && !document.getElementById('aigsTriggerBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'aigsTriggerBtn';
      btn.className = 'icon-btn';
      btn.title = '全站搜索 (⌘K)';
      btn.setAttribute('aria-label', '全站搜索');
      btn.innerHTML = `<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.6"></circle><path d="M10.5 10.5L14 14" stroke-linecap="round"></path></svg>`;
      btn.addEventListener('click', () => modal.open());
      const themeBtn = courseRight.querySelector('#themeToggle');
      if (themeBtn) courseRight.insertBefore(btn, themeBtn);
      else courseRight.appendChild(btn);
    }
  }

  function init() {
    injectStyles();
    const modal = createModal();
    mountTrigger(modal);
    window.openAiInfraSearch = modal.open;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
