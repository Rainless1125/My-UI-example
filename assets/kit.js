/*
 * UI Atlas — 共用設計 Token、Tailwind 設定與元件互動輔助函式
 * 這個檔案同時被展示頁使用，也會被「下載單檔 HTML」功能內嵌，讓匯出的元件可以獨立運作。
 */
(function () {
  const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

  const KIT_CONFIG = {
    darkMode: 'class',
    theme: {
      extend: {
        fontFamily: {
          sans: ['Inter', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
          mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        },
        colors: {
          canvas: v('--canvas'),
          surface: v('--surface'),
          subtle: v('--subtle'),
          line: v('--line'),
          ink: { DEFAULT: v('--ink'), soft: v('--ink-soft'), faint: v('--ink-faint') },
          brand: {
            50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8',
            500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81', 950: '#1e1b4b',
          },
        },
        boxShadow: {
          soft: '0 1px 2px rgb(0 0 0 / .04), 0 4px 16px -4px rgb(0 0 0 / .08)',
          lift: '0 1px 2px rgb(0 0 0 / .05), 0 12px 32px -8px rgb(0 0 0 / .16)',
        },
        keyframes: {
          shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
          indeterminate: { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(300%)' } },
          equalize: { '0%,100%': { transform: 'scaleY(.35)' }, '50%': { transform: 'scaleY(1)' } },
          hop: { '0%,80%,100%': { transform: 'translateY(0)', opacity: '.45' }, '40%': { transform: 'translateY(-6px)', opacity: '1' } },
          stripes: { '0%': { backgroundPosition: '0 0' }, '100%': { backgroundPosition: '1.5rem 0' } },
          drain: { '0%': { transform: 'scaleX(1)' }, '100%': { transform: 'scaleX(0)' } },
          float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
          'gradient-x': { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
          'fade-up': { '0%': { opacity: '0', transform: 'translateY(6px)' }, '100%': { opacity: '1', transform: 'none' } },
          radar: { '0%': { transform: 'scale(.6)', opacity: '.8' }, '100%': { transform: 'scale(2.4)', opacity: '0' } },
          ticker: { '0%,20%': { transform: 'translateY(0)' }, '25%,45%': { transform: 'translateY(-25%)' }, '50%,70%': { transform: 'translateY(-50%)' }, '75%,95%': { transform: 'translateY(-75%)' }, '100%': { transform: 'translateY(0)' } },
          draw: { '0%': { strokeDashoffset: '400' }, '60%,100%': { strokeDashoffset: '0' } },
          'grid-fade': { '0%,70%,100%': { transform: 'scale(1)', opacity: '1' }, '35%': { transform: 'scale(.4)', opacity: '.3' } },
          dash: {
            '0%': { strokeDasharray: '1 150', strokeDashoffset: '0' },
            '50%': { strokeDasharray: '90 150', strokeDashoffset: '-35' },
            '100%': { strokeDasharray: '90 150', strokeDashoffset: '-124' },
          },
        },
        animation: {
          shimmer: 'shimmer 2.2s linear infinite',
          indeterminate: 'indeterminate 1.4s cubic-bezier(.65,0,.35,1) infinite',
          equalize: 'equalize 1s ease-in-out infinite',
          hop: 'hop 1.2s ease-in-out infinite',
          stripes: 'stripes .8s linear infinite',
          drain: 'drain 5s linear infinite',
          float: 'float 3s ease-in-out infinite',
          'gradient-x': 'gradient-x 4s ease infinite',
          'fade-up': 'fade-up .35s ease both',
          radar: 'radar 2.2s ease-out infinite',
          'spin-slow': 'spin 3s linear infinite',
          dash: 'dash 1.5s ease-in-out infinite',
          draw: 'draw 2.4s ease-in-out infinite',
          ticker: 'ticker 6s cubic-bezier(.65,0,.35,1) infinite',
          'grid-fade': 'grid-fade 1.3s ease-in-out infinite',
        },
      },
    },
  };

  const KIT_CSS = `
:root{--canvas:248 248 250;--surface:255 255 255;--subtle:243 244 246;--line:228 228 231;--ink:24 24 27;--ink-soft:82 82 91;--ink-faint:150 150 160;color-scheme:light}
.dark{--canvas:12 12 14;--surface:24 24 27;--subtle:36 36 40;--line:48 48 54;--ink:244 244 245;--ink-soft:170 170 180;--ink-faint:113 113 122;color-scheme:dark}
`;

  function installKit() {
    const split = (s) => (s || '').split(/\s+/).filter(Boolean);
    const swapCls = (el, add, remove) => {
      el.classList.remove(...split(remove));
      el.classList.add(...split(add));
    };
    const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const UIK = {
      /* 群組單選：容器 [data-pick] 定義 data-on / data-off，子項目 [data-item] */
      pick(el) {
        const g = el.closest('[data-pick]');
        if (!g) return;
        const items = [...g.querySelectorAll('[data-item]')].filter((it) => it.closest('[data-pick]') === g);
        items.forEach((it) => {
          swapCls(it, g.dataset.off, g.dataset.on);
          it.setAttribute('aria-selected', 'false');
        });
        swapCls(el, g.dataset.on, g.dataset.off);
        el.setAttribute('aria-selected', 'true');
        if (el.dataset.tab) {
          g.querySelectorAll('[data-panel]').forEach((p) => p.classList.toggle('hidden', p.dataset.panel !== el.dataset.tab));
        }
        UIK.indicator(g);
      },
      /* 滑動指示器：data-indicator="pct" 以索引百分比移動；"x" / "y" 以實際尺寸量測 */
      indicator(g) {
        const ind = [...g.querySelectorAll('[data-indicator]')].find((n) => n.closest('[data-pick]') === g);
        if (!ind) return;
        const items = [...g.querySelectorAll('[data-item]')].filter((it) => it.closest('[data-pick]') === g);
        const el = items.find((it) => it.getAttribute('aria-selected') === 'true') || items[0];
        if (!el) return;
        const mode = ind.dataset.indicator;
        if (mode === 'pct') {
          ind.style.transform = `translateX(${items.indexOf(el) * 100}%)`;
        } else if (mode === 'y') {
          ind.style.top = el.offsetTop + 'px';
          ind.style.height = el.offsetHeight + 'px';
        } else {
          ind.style.left = el.offsetLeft + 'px';
          ind.style.width = el.offsetWidth + 'px';
        }
      },
      /* 單一元素雙態切換：data-on / data-off，子元素 [data-swap] 會切換列出的 class，[data-alt] 會交換文字 */
      flip(el) {
        const pressed = el.getAttribute('aria-pressed') === 'true';
        if (pressed) swapCls(el, el.dataset.off, el.dataset.on);
        else swapCls(el, el.dataset.on, el.dataset.off);
        el.setAttribute('aria-pressed', String(!pressed));
        el.querySelectorAll('[data-swap]').forEach((n) => split(n.dataset.swap).forEach((c) => n.classList.toggle(c)));
        el.querySelectorAll('[data-alt]').forEach((n) => {
          const t = n.textContent;
          n.textContent = n.dataset.alt;
          n.dataset.alt = t;
        });
        el.querySelectorAll('[data-count]').forEach((n) => {
          n.textContent = String(+n.textContent + (pressed ? -1 : 1));
        });
      },
      /* 載入狀態按鈕示範 */
      load(el, done) {
        if (el.dataset.busy) return;
        el.dataset.busy = '1';
        const html = el.innerHTML;
        el.style.minWidth = el.offsetWidth + 'px';
        el.disabled = true;
        el.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>處理中</span>';
        setTimeout(() => {
          el.innerHTML = '<i class="fa-solid fa-check"></i><span>' + esc(done || '已完成') + '</span>';
          setTimeout(() => {
            el.innerHTML = html;
            el.disabled = false;
            el.style.minWidth = '';
            delete el.dataset.busy;
          }, 1300);
        }, 1400);
      },
      /* 依序切換 data-state，搭配 group-data-[state=xxx]: 變體使用 */
      state(el, states, times) {
        if (el.dataset.state && el.dataset.state !== '') return;
        let i = 0;
        const next = () => {
          el.dataset.state = states[i] || '';
          if (i < states.length) setTimeout(next, times[i++] || 1200);
        };
        next();
      },
      ripple(e, el) {
        const r = el.getBoundingClientRect();
        const d = Math.max(r.width, r.height);
        const s = document.createElement('span');
        s.style.cssText = `position:absolute;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px;width:${d}px;height:${d}px;border-radius:9999px;background:currentColor;opacity:.28;transform:scale(0);pointer-events:none;transition:transform .55s ease,opacity .7s ease`;
        el.appendChild(s);
        requestAnimationFrame(() => {
          s.style.transform = 'scale(2.4)';
          s.style.opacity = '0';
        });
        setTimeout(() => s.remove(), 750);
      },
      magnet(e, el) {
        if (!e) return void (el.style.transform = '');
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
      },
      tilt(e, el) {
        if (!e) return void (el.style.transform = '');
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-py * 12}deg) rotateY(${px * 14}deg)`;
      },
      spot(e, el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', e.clientX - r.left + 'px');
        el.style.setProperty('--y', e.clientY - r.top + 'px');
      },
      step(el, d) {
        const g = el.closest('[data-stepper]');
        const o = g.querySelector('[data-value]');
        const min = +(g.dataset.min ?? 0);
        const max = +(g.dataset.max ?? 99);
        const cur = o.tagName === 'INPUT' ? +o.value : +o.textContent;
        const n = Math.min(max, Math.max(min, cur + d));
        if (o.tagName === 'INPUT') o.value = n;
        else o.textContent = n;
      },
      rate(el) {
        const g = el.closest('[data-rate]');
        const items = [...g.querySelectorAll('[data-item]')];
        const i = items.indexOf(el);
        items.forEach((it, k) => (k <= i ? swapCls(it, g.dataset.on, g.dataset.off) : swapCls(it, g.dataset.off, g.dataset.on)));
        const out = g.querySelector('[data-out]');
        if (out) out.textContent = (g.dataset.labels ? g.dataset.labels.split(',')[i] : i + 1 + '.0');
      },
      range(input) {
        const p = ((input.value - input.min) / (input.max - input.min)) * 100;
        input.style.setProperty('--p', p + '%');
        const g = input.closest('[data-range]');
        const out = g && g.querySelector('[data-out]');
        if (out) {
          const labels = g.dataset.labels && g.dataset.labels.split(',');
          out.textContent = labels ? labels[Math.round((input.value - input.min) / (+input.step || 1))] : input.value + (g.dataset.unit || '');
        }
        if (g) g.style.setProperty('--p', p + '%');
      },
      count(el) {
        const g = el.closest('[data-counter]');
        const out = g && g.querySelector('[data-out]');
        if (out) out.textContent = el.value.length;
      },
      pw(btn) {
        const input = btn.parentElement.querySelector('input');
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        const ic = btn.querySelector('i');
        ic.classList.toggle('fa-eye', !show);
        ic.classList.toggle('fa-eye-slash', show);
      },
      strength(input) {
        const g = input.closest('[data-strength]');
        const val = input.value;
        let s = 0;
        if (val.length >= 8) s++;
        if (/[A-Z]/.test(val) && /[a-z]/.test(val)) s++;
        if (/\d/.test(val)) s++;
        if (/[^A-Za-z0-9]/.test(val)) s++;
        const colors = ['bg-rose-500', 'bg-amber-500', 'bg-lime-500', 'bg-emerald-500'];
        const labels = ['太弱', '普通', '良好', '非常安全'];
        g.querySelectorAll('[data-bar]').forEach((b, i) => {
          b.classList.remove(...colors, 'bg-line');
          b.classList.add(i < s ? colors[s - 1] : 'bg-line');
        });
        const out = g.querySelector('[data-out]');
        if (out) out.textContent = val ? labels[Math.max(0, s - 1)] : '請輸入密碼';
      },
      otp(input) {
        input.value = input.value.replace(/\D/g, '').slice(-1);
        if (input.value && input.nextElementSibling) input.nextElementSibling.focus();
      },
      otpBack(e, input) {
        if (e.key === 'Backspace' && !input.value && input.previousElementSibling) input.previousElementSibling.focus();
      },
      chip(e, input) {
        if (e.key !== 'Enter' || !input.value.trim()) return;
        e.preventDefault();
        const t = document.createElement('span');
        t.className = input.dataset.chip;
        t.innerHTML = esc(input.value.trim()) + '<button type="button" aria-label="移除" onclick="this.parentElement.remove()" class="opacity-60 hover:opacity-100"><i class="fa-solid fa-xmark text-[10px]"></i></button>';
        input.before(t);
        input.value = '';
      },
      acc(btn) {
        const single = btn.closest('[data-single]');
        const open = btn.getAttribute('aria-expanded') === 'true';
        if (single && !open) {
          single.querySelectorAll('[aria-expanded="true"]').forEach((b) => b !== btn && UIK.acc(b));
        }
        btn.setAttribute('aria-expanded', String(!open));
        const panel = btn.nextElementSibling;
        panel.style.gridTemplateRows = open ? '0fr' : '1fr';
        const ch = btn.querySelector('[data-chevron]');
        if (ch) ch.style.transform = open ? '' : `rotate(${ch.dataset.chevron || 180}deg)`;
        const host = btn.closest('[data-acc-item]');
        if (host) host.toggleAttribute('data-open', !open);
      },
      menu(btn) {
        const m = btn.parentElement.querySelector('[data-menu]');
        const willOpen = m.classList.contains('hidden');
        document.querySelectorAll('[data-menu]').forEach((x) => x !== m && !x.hasAttribute('data-static') && x.classList.add('hidden'));
        m.classList.toggle('hidden', !willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      },
      dismiss(el) {
        const t = el.closest('[data-dismiss]');
        t.style.transition = 'opacity .25s ease, transform .25s ease';
        t.style.opacity = '0';
        t.style.transform = 'translateY(-4px) scale(.98)';
        setTimeout(() => {
          t.style.opacity = '';
          t.style.transform = '';
        }, 1600);
      },
      copy(el, text) {
        try {
          navigator.clipboard.writeText(text);
        } catch (err) { /* 示範用，忽略 */ }
        const ic = el.querySelector('i');
        if (!ic) return;
        const prev = ic.className;
        ic.className = 'fa-solid fa-check';
        setTimeout(() => (ic.className = prev), 1300);
      },
      modal(el, open) {
        const root = el.closest('[data-modal-root]');
        root.toggleAttribute('data-open', open);
      },
      tree(btn) {
        const li = btn.parentElement;
        const sub = li.querySelector(':scope > ul');
        if (!sub) return;
        sub.classList.toggle('hidden');
        const ch = btn.querySelector('[data-chevron]');
        if (ch) ch.classList.toggle('rotate-90');
        const fd = btn.querySelector('[data-folder]');
        if (fd) {
          fd.classList.toggle('fa-folder');
          fd.classList.toggle('fa-folder-open');
        }
      },
      /* 三態全選：容器 [data-tri]，全選 [data-tri-all]，子項目 [data-tri-item] */
      tri(el) {
        const g = el.closest('[data-tri]');
        const all = g.querySelector('[data-tri-all]');
        const kids = [...g.querySelectorAll('[data-tri-item]')];
        if (el === all) kids.forEach((k) => (k.checked = all.checked));
        const n = kids.filter((k) => k.checked).length;
        all.checked = n === kids.length;
        all.indeterminate = n > 0 && n < kids.length;
        const out = g.querySelector('[data-out]');
        if (out) out.textContent = n;
      },
      /*
       * 多選下拉（類似 bootstrap-select）
       * 容器 [data-ms]：data-placeholder 提示文字、data-format="list|chips"、data-count-after 超過幾項改顯示「已選 N 項」、
       *               data-max 最多可選數量、data-apply 需按「套用」才更新顯示、data-chip 標籤樣式
       * 子元素：[data-ms-trigger] 觸發器、[data-menu] 下拉面板、[data-ms-search] 搜尋框、[data-ms-group] 群組、
       *        [data-ms-opt] 選項（內含 checkbox 與 [data-ms-label]）、[data-ms-display] 顯示區、
       *        [data-ms-count] 已選數量、[data-ms-badge] 數量徽章、[data-ms-empty] 無結果提示、[data-ms-limit] 上限提示
       */
      ms(el) {
        return el.closest('[data-ms]');
      },
      msToggle(trigger) {
        UIK.menu(trigger);
        const g = UIK.ms(trigger);
        const panel = g.querySelector('[data-menu]');
        const search = g.querySelector('[data-ms-search]');
        if (search && !panel.classList.contains('hidden')) search.focus({ preventScroll: true });
      },
      msKey(e, trigger) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          UIK.msToggle(trigger);
        }
      },
      msFilter(input) {
        const g = UIK.ms(input);
        const q = input.value.trim().toLowerCase();
        let hits = 0;
        g.querySelectorAll('[data-ms-opt]').forEach((o) => {
          const hit = !q || o.textContent.toLowerCase().includes(q);
          o.classList.toggle('hidden', !hit);
          if (hit) hits++;
        });
        g.querySelectorAll('[data-ms-group]').forEach((gr) => gr.classList.toggle('hidden', !gr.querySelector('[data-ms-opt]:not(.hidden)')));
        const empty = g.querySelector('[data-ms-empty]');
        if (empty) empty.classList.toggle('hidden', hits > 0);
      },
      msAll(btn, on) {
        const g = UIK.ms(btn);
        const max = +g.dataset.max || Infinity;
        let n = g.querySelectorAll('[data-ms-opt] input:checked').length;
        g.querySelectorAll(on ? '[data-ms-opt]:not(.hidden) input' : '[data-ms-opt] input').forEach((i) => {
          if (!on) i.checked = false;
          else if (!i.checked && n < max) {
            i.checked = true;
            n++;
          }
        });
        UIK.msSync(g);
      },
      msSync(el) {
        const g = el.matches && el.matches('[data-ms]') ? el : UIK.ms(el);
        const boxes = [...g.querySelectorAll('[data-ms-opt] input')];
        const n = boxes.filter((i) => i.checked).length;
        const max = +g.dataset.max || 0;
        if (max) {
          boxes.forEach((i) => {
            i.disabled = !i.checked && n >= max;
            i.closest('[data-ms-opt]').classList.toggle('opacity-40', i.disabled);
          });
          const lim = g.querySelector('[data-ms-limit]');
          if (lim) lim.classList.toggle('text-amber-600', n >= max);
        }
        g.querySelectorAll('[data-ms-count]').forEach((c) => (c.textContent = n));
        if (!g.hasAttribute('data-apply')) UIK.msRender(g);
      },
      msRender(g) {
        const sel = [...g.querySelectorAll('[data-ms-opt] input:checked')];
        const labels = sel.map((i) => i.closest('[data-ms-opt]').querySelector('[data-ms-label]').textContent.trim());
        const d = g.querySelector('[data-ms-display]');
        const ph = g.dataset.placeholder || '請選擇';
        if (d) {
          if (g.dataset.format === 'chips') {
            d.innerHTML = labels.length
              ? sel.map((i, k) => `<span class="${g.dataset.chip || ''}">${esc(labels[k])}<button type="button" aria-label="移除 ${esc(labels[k])}" data-ms-remove="${esc(i.value)}" onclick="UIK.msRemove(event,this)" class="w-4 h-4 rounded grid place-items-center opacity-60 hover:opacity-100"><i class="fa-solid fa-xmark text-[9px]"></i></button></span>`).join('')
              : `<span class="px-1 text-ink-faint">${esc(ph)}</span>`;
          } else {
            const after = +g.dataset.countAfter || 2;
            d.textContent = !labels.length ? ph : labels.length > after ? `已選 ${labels.length} 項` : labels.join('、');
            d.classList.toggle('text-ink-faint', !labels.length);
          }
        }
        g.querySelectorAll('[data-ms-badge]').forEach((b) => {
          b.textContent = labels.length;
          b.classList.toggle('hidden', !labels.length);
        });
        g.querySelectorAll('[data-ms-clear]').forEach((b) => b.classList.toggle('hidden', !labels.length));
      },
      msRemove(e, btn) {
        e.stopPropagation();
        const g = UIK.ms(btn);
        const box = [...g.querySelectorAll('[data-ms-opt] input')].find((i) => i.value === btn.dataset.msRemove);
        if (box) box.checked = false;
        UIK.msSync(g);
        UIK.msRender(g);
      },
      msClear(e, btn) {
        e.stopPropagation();
        UIK.msAll(btn, false);
        UIK.msRender(UIK.ms(btn));
      },
      msApply(btn) {
        const g = UIK.ms(btn);
        UIK.msRender(g);
        const panel = g.querySelector('[data-menu]');
        panel.classList.add('hidden');
        const t = g.querySelector('[data-ms-trigger]');
        if (t) t.setAttribute('aria-expanded', 'false');
      },
      /* ---------- 進階表單：可搜尋單選下拉（combobox）[data-cb] ---------- */
      cbOpts(g) {
        return [...g.querySelectorAll('[data-cb-opt]')];
      },
      cbShow(g, open) {
        g.querySelector('[data-cb-list]').classList.toggle('hidden', !open);
        g.querySelector('[data-cb-input]').setAttribute('aria-expanded', String(open));
      },
      cbActive(g, opt) {
        UIK.cbOpts(g).forEach((o) => o.toggleAttribute('data-active', o === opt));
        const input = g.querySelector('[data-cb-input]');
        if (opt) {
          input.setAttribute('aria-activedescendant', opt.id);
          opt.scrollIntoView({ block: 'nearest' });
        } else input.removeAttribute('aria-activedescendant');
      },
      cbFilter(input, query) {
        const g = input.closest('[data-cb]');
        const q = (query === undefined ? input.value : query).trim().toLowerCase();
        let first = null;
        let hits = 0;
        UIK.cbOpts(g).forEach((o) => {
          const label = o.dataset.label;
          const idx = label.toLowerCase().indexOf(q);
          const hit = !q || idx >= 0 || (o.dataset.keywords || '').toLowerCase().includes(q);
          o.classList.toggle('hidden', !hit);
          o.querySelector('[data-cb-text]').innerHTML = q && idx >= 0
            ? esc(label.slice(0, idx)) + '<mark class="bg-transparent text-brand-600 dark:text-brand-400 font-semibold">' + esc(label.slice(idx, idx + q.length)) + '</mark>' + esc(label.slice(idx + q.length))
            : esc(label);
          if (hit) {
            hits++;
            if (!first) first = o;
          }
        });
        const empty = g.querySelector('[data-cb-empty]');
        if (empty) empty.classList.toggle('hidden', hits > 0);
        UIK.cbActive(g, first);
      },
      cbFocus(input) {
        UIK.cbFilter(input, '');
        UIK.cbShow(input.closest('[data-cb]'), true);
        input.select();
      },
      cbInput(input) {
        UIK.cbShow(input.closest('[data-cb]'), true);
        UIK.cbFilter(input);
      },
      cbKey(e, input) {
        const g = input.closest('[data-cb]');
        const open = !g.querySelector('[data-cb-list]').classList.contains('hidden');
        const vis = UIK.cbOpts(g).filter((o) => !o.classList.contains('hidden'));
        const cur = vis.findIndex((o) => o.hasAttribute('data-active'));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!open) return UIK.cbFocus(input);
          if (!vis.length) return;
          const n = vis.length;
          UIK.cbActive(g, vis[e.key === 'ArrowDown' ? (cur + 1) % n : (cur - 1 + n) % n]);
        } else if (e.key === 'Enter') {
          if (open && cur >= 0) {
            e.preventDefault();
            UIK.cbPick(vis[cur]);
          }
        } else if (e.key === 'Escape' && open) {
          e.preventDefault();
          e.stopPropagation();
          UIK.cbRestore(g);
          UIK.cbShow(g, false);
        }
      },
      cbPick(opt) {
        const g = opt.closest('[data-cb]');
        UIK.cbOpts(g).forEach((o) => o.setAttribute('aria-selected', String(o === opt)));
        g.dataset.value = opt.dataset.value;
        g.querySelector('[data-cb-input]').value = opt.dataset.label;
        const clear = g.querySelector('[data-cb-clear]');
        if (clear) clear.classList.remove('hidden');
        UIK.cbShow(g, false);
      },
      cbRestore(g) {
        const sel = UIK.cbOpts(g).find((o) => o.getAttribute('aria-selected') === 'true');
        g.querySelector('[data-cb-input]').value = sel ? sel.dataset.label : '';
        const clear = g.querySelector('[data-cb-clear]');
        if (clear) clear.classList.toggle('hidden', !sel);
      },
      cbBlur(input) {
        const g = input.closest('[data-cb]');
        setTimeout(() => {
          if (!g.contains(document.activeElement)) {
            UIK.cbRestore(g);
            UIK.cbShow(g, false);
          }
        }, 120);
      },
      cbClear(btn) {
        const g = btn.closest('[data-cb]');
        UIK.cbOpts(g).forEach((o) => o.setAttribute('aria-selected', 'false'));
        delete g.dataset.value;
        const input = g.querySelector('[data-cb-input]');
        input.value = '';
        btn.classList.add('hidden');
        input.focus();
      },

      /* ---------- 進階表單：可建立新項目的標籤輸入 [data-tg] ---------- */
      tgItems(g) {
        return [...g.querySelectorAll('[data-tg-chips] [data-tg-val]')];
      },
      tgList(g) {
        const input = g.querySelector('[data-tg-input]');
        const q = input.value.trim();
        const ql = q.toLowerCase();
        const have = UIK.tgItems(g).map((c) => c.dataset.tgVal.toLowerCase());
        const sugg = (g.dataset.suggest || '').split(',').filter((s) => s && !have.includes(s.toLowerCase()) && (!ql || s.toLowerCase().includes(ql))).slice(0, 6);
        const row = (val, inner) => `<button type="button" role="option" data-tg-opt="${esc(val)}" onmousedown="event.preventDefault()" onclick="UIK.tgAdd(this.closest('[data-tg]'),this.dataset.tgOpt)" class="w-full flex items-center gap-2 h-8 px-2.5 rounded-md text-left text-sm text-ink hover:bg-subtle data-[active]:bg-subtle">${inner}</button>`;
        const rows = sugg.map((s) => row(s, `<i class="fa-solid fa-hashtag text-[10px] text-ink-faint"></i>${esc(s)}`));
        if (q && !have.includes(ql) && !sugg.some((s) => s.toLowerCase() === ql)) rows.push(row(q, `<i class="fa-solid fa-plus text-[10px] text-brand-600"></i>建立「<span class="font-semibold">${esc(q)}</span>」`));
        const list = g.querySelector('[data-tg-list]');
        list.innerHTML = rows.join('') || '<p class="px-2.5 py-2 text-xs text-ink-faint">沒有更多建議，可直接輸入新的標籤</p>';
        const first = list.querySelector('[data-tg-opt]');
        if (first) first.setAttribute('data-active', '');
        const open = document.activeElement === input;
        list.classList.toggle('hidden', !open);
        input.setAttribute('aria-expanded', String(open));
      },
      tgBlur(input) {
        const g = input.closest('[data-tg]');
        setTimeout(() => {
          if (document.activeElement !== input) {
            g.querySelector('[data-tg-list]').classList.add('hidden');
            input.setAttribute('aria-expanded', 'false');
          }
        }, 120);
      },
      tgKey(e, input) {
        const g = input.closest('[data-tg]');
        const list = g.querySelector('[data-tg-list]');
        const opts = [...list.querySelectorAll('[data-tg-opt]')];
        const cur = opts.findIndex((o) => o.hasAttribute('data-active'));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!opts.length) return;
          const n = opts.length;
          const next = e.key === 'ArrowDown' ? (cur + 1) % n : (cur - 1 + n) % n;
          opts.forEach((o, i) => o.toggleAttribute('data-active', i === next));
        } else if (e.key === 'Enter' || e.key === ',' || e.key === '，') {
          e.preventDefault();
          const pick = !list.classList.contains('hidden') && cur >= 0 ? opts[cur].dataset.tgOpt : input.value.trim();
          if (pick) UIK.tgAdd(g, pick);
        } else if (e.key === 'Backspace' && !input.value) {
          const chips = UIK.tgItems(g);
          if (chips.length) {
            chips[chips.length - 1].remove();
            UIK.tgSync(g);
            UIK.tgList(g);
          }
        } else if (e.key === 'Escape' && !list.classList.contains('hidden')) {
          e.stopPropagation();
          list.classList.add('hidden');
        }
      },
      tgAdd(g, raw) {
        const val = raw.trim();
        if (!val) return;
        const input = g.querySelector('[data-tg-input]');
        const exist = UIK.tgItems(g).find((c) => c.dataset.tgVal.toLowerCase() === val.toLowerCase());
        if (exist) {
          exist.classList.add('ring-2', 'ring-amber-400');
          setTimeout(() => exist.classList.remove('ring-2', 'ring-amber-400'), 800);
        } else if (UIK.tgItems(g).length >= (+g.dataset.max || Infinity)) {
          const lim = g.querySelector('[data-tg-limit]');
          if (lim) {
            lim.classList.add('text-rose-600');
            setTimeout(() => lim.classList.remove('text-rose-600'), 900);
          }
          return;
        } else {
          const chip = document.createElement('span');
          chip.dataset.tgVal = val;
          chip.className = g.dataset.chip || '';
          chip.innerHTML = esc(val) + `<button type="button" aria-label="移除 ${esc(val)}" onclick="UIK.tgRemove(this)" class="w-4 h-4 rounded grid place-items-center opacity-60 hover:opacity-100"><i class="fa-solid fa-xmark text-[9px]"></i></button>`;
          g.querySelector('[data-tg-chips]').appendChild(chip);
        }
        input.value = '';
        UIK.tgSync(g);
        UIK.tgList(g);
      },
      tgRemove(btn) {
        const g = btn.closest('[data-tg]');
        btn.parentElement.remove();
        UIK.tgSync(g);
        g.querySelector('[data-tg-input]').focus();
      },
      tgSync(g) {
        const n = UIK.tgItems(g).length;
        g.querySelectorAll('[data-tg-count]').forEach((c) => (c.textContent = n));
        const lim = g.querySelector('[data-tg-limit]');
        if (lim) lim.classList.toggle('text-amber-600', n >= (+g.dataset.max || Infinity));
      },

      /* ---------- 進階表單：雙欄穿梭框 [data-tf] ---------- */
      tfSync(g) {
        g.querySelectorAll('[data-tf-side]').forEach((side) => {
          const items = [...side.querySelectorAll('[data-tf-item]')];
          const vis = items.filter((i) => !i.classList.contains('hidden'));
          const checked = items.filter((i) => i.querySelector('input').checked);
          side.querySelector('[data-tf-count]').textContent = `${checked.length} / ${items.length}`;
          const all = side.querySelector('[data-tf-all]');
          const visChecked = vis.filter((i) => i.querySelector('input').checked).length;
          all.checked = vis.length > 0 && visChecked === vis.length;
          all.indeterminate = visChecked > 0 && visChecked < vis.length;
          all.disabled = vis.length === 0;
          const empty = side.querySelector('[data-tf-empty]');
          if (empty) empty.classList.toggle('hidden', vis.length > 0);
          const btn = g.querySelector(`[data-tf-move="${side.dataset.tfSide === 'left' ? 'right' : 'left'}"]`);
          if (btn) btn.disabled = checked.length === 0;
        });
      },
      tfAll(cb) {
        cb.closest('[data-tf-side]').querySelectorAll('[data-tf-item]:not(.hidden) input').forEach((i) => (i.checked = cb.checked));
        UIK.tfSync(cb.closest('[data-tf]'));
      },
      tfFilter(input) {
        const q = input.value.trim().toLowerCase();
        input.closest('[data-tf-side]').querySelectorAll('[data-tf-item]').forEach((i) => i.classList.toggle('hidden', !!q && !i.textContent.toLowerCase().includes(q)));
        UIK.tfSync(input.closest('[data-tf]'));
      },
      tfMove(btn) {
        const g = btn.closest('[data-tf]');
        const to = btn.dataset.tfMove;
        const src = g.querySelector(`[data-tf-side="${to === 'right' ? 'left' : 'right'}"]`);
        const dst = g.querySelector(`[data-tf-side="${to}"] [data-tf-list]`);
        src.querySelectorAll('[data-tf-item]').forEach((i) => {
          const c = i.querySelector('input');
          if (!c.checked) return;
          c.checked = false;
          i.classList.remove('hidden');
          dst.appendChild(i);
        });
        UIK.tfSync(g);
      },

      /* ---------- 進階表單：日期選擇器 [data-dp] ---------- */
      dpKey(d) {
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      },
      dpParse(s) {
        const [y, m, d] = s.split('-').map(Number);
        return new Date(y, m - 1, d || 1);
      },
      dpFmt(d) {
        return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日（${'日一二三四五六'[d.getDay()]}）`;
      },
      dpOpen(trigger) {
        const g = trigger.closest('[data-dp]');
        g.dataset.view = (g.dataset.value || UIK.dpKey(new Date())).slice(0, 7);
        UIK.dpRender(g);
        UIK.menu(trigger);
      },
      dpNav(btn, delta) {
        const g = btn.closest('[data-dp]');
        const v = UIK.dpParse(g.dataset.view);
        v.setMonth(v.getMonth() + delta);
        g.dataset.view = UIK.dpKey(v).slice(0, 7);
        UIK.dpRender(g);
      },
      dpRender(g) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!g.dataset.view) g.dataset.view = UIK.dpKey(today).slice(0, 7);
        const v = UIK.dpParse(g.dataset.view);
        const y = v.getFullYear();
        const m = v.getMonth();
        g.querySelector('[data-dp-title]').textContent = `${y} 年 ${m + 1} 月`;
        const noPast = g.hasAttribute('data-no-past');
        let html = '<span></span>'.repeat(new Date(y, m, 1).getDay());
        for (let d = 1, n = new Date(y, m + 1, 0).getDate(); d <= n; d++) {
          const date = new Date(y, m, d);
          const k = UIK.dpKey(date);
          const sel = g.dataset.value === k;
          const isToday = +date === +today;
          const dis = noPast && date < today;
          const wk = date.getDay() === 0 || date.getDay() === 6;
          const cls = sel ? 'bg-brand-600 text-white font-semibold' : dis ? 'text-ink-faint/40 cursor-not-allowed' : `hover:bg-subtle ${isToday ? 'font-semibold text-brand-600 dark:text-brand-400' : wk ? 'text-ink-soft' : 'text-ink'}`;
          html += `<button type="button" data-dp-day="${k}" ${dis ? 'disabled' : ''} ${sel ? 'aria-pressed="true"' : ''} aria-label="${UIK.dpFmt(date)}${isToday ? '，今天' : ''}" onclick="UIK.dpSet(this.closest('[data-dp]'),this.dataset.dpDay)" class="relative mx-auto w-9 h-9 rounded-full text-sm tabular-nums transition ${cls}">${d}${isToday ? `<span class="absolute left-1/2 bottom-1 -translate-x-1/2 w-1 h-1 rounded-full ${sel ? 'bg-white' : 'bg-brand-600'}"></span>` : ''}</button>`;
        }
        g.querySelector('[data-dp-grid]').innerHTML = html;
        const prev = g.querySelector('[data-dp-prev]');
        if (prev && noPast) prev.disabled = y === today.getFullYear() && m === today.getMonth();
      },
      dpSet(g, k, keepOpen) {
        g.dataset.value = k;
        const out = g.querySelector('[data-dp-display]');
        out.textContent = UIK.dpFmt(UIK.dpParse(k));
        out.classList.remove('text-ink-faint');
        const clear = g.querySelector('[data-dp-clear]');
        if (clear) clear.classList.remove('hidden');
        const hidden = g.querySelector('input[type=hidden]');
        if (hidden) hidden.value = k;
        if (!keepOpen) {
          g.querySelector('[data-menu]').classList.add('hidden');
          const t = g.querySelector('[data-dp-trigger]');
          t.setAttribute('aria-expanded', 'false');
          t.focus({ preventScroll: true });
        }
      },
      dpQuick(btn, what) {
        const g = btn.closest('[data-dp]');
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        if (what === 'tomorrow') d.setDate(d.getDate() + 1);
        if (what === 'nextMon') d.setDate(d.getDate() + (((8 - d.getDay()) % 7) || 7));
        UIK.dpSet(g, UIK.dpKey(d));
      },
      dpClear(btn) {
        const g = btn.closest('[data-dp]');
        delete g.dataset.value;
        const out = g.querySelector('[data-dp-display]');
        out.textContent = g.dataset.placeholder || '選擇日期';
        out.classList.add('text-ink-faint');
        btn.classList.add('hidden');
        const hidden = g.querySelector('input[type=hidden]');
        if (hidden) hidden.value = '';
      },

      /* ---------- 進階表單：輸入遮罩 data-mask="phone|card|expiry" ---------- */
      luhn(s) {
        let sum = 0;
        for (let i = s.length - 1, alt = false; i >= 0; i--, alt = !alt) {
          let n = +s[i];
          if (alt && (n *= 2) > 9) n -= 9;
          sum += n;
        }
        return sum % 10 === 0;
      },
      mask(input) {
        const type = input.dataset.mask;
        let d = input.value.replace(/\D/g, '');
        let v = d;
        let ok = false;
        let full = 0;
        if (type === 'phone') {
          d = d.slice(0, 10);
          full = 10;
          v = [d.slice(0, 4), d.slice(4, 7), d.slice(7, 10)].filter(Boolean).join('-');
          ok = /^09\d{8}$/.test(d);
        } else if (type === 'card') {
          const amex = /^3[47]/.test(d);
          full = amex ? 15 : 16;
          d = d.slice(0, full);
          v = amex ? [d.slice(0, 4), d.slice(4, 10), d.slice(10)].filter(Boolean).join(' ') : d.replace(/(.{4})/g, '$1 ').trim();
          const brand = /^4/.test(d) ? 'fa-brands fa-cc-visa text-[#1a1f71] dark:text-sky-300'
            : /^(5[1-5]|2[2-7])/.test(d) ? 'fa-brands fa-cc-mastercard text-[#eb001b]'
            : amex ? 'fa-brands fa-cc-amex text-[#2e77bc]'
            : /^35/.test(d) ? 'fa-brands fa-cc-jcb text-[#0b4ea2] dark:text-sky-300'
            : 'fa-regular fa-credit-card text-ink-faint';
          const b = input.closest('[data-mk-field]').querySelector('[data-mk-brand]');
          if (b) b.className = brand + ' text-xl transition';
          ok = d.length === full && UIK.luhn(d);
        } else if (type === 'expiry') {
          d = d.slice(0, 4);
          full = 4;
          if (d.length && +d[0] > 1) d = ('0' + d).slice(0, 4);
          if (d.length >= 2 && +d.slice(0, 2) > 12) d = '12' + d.slice(2);
          if (d.slice(0, 2) === '00') d = '01' + d.slice(2);
          v = d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d;
          if (d.length === 4) {
            const now = new Date();
            const mm = +d.slice(0, 2);
            const yy = 2000 + +d.slice(2);
            ok = yy > now.getFullYear() || (yy === now.getFullYear() && mm >= now.getMonth() + 1);
          }
        }
        input.value = v;
        const field = input.closest('[data-mk-field]');
        field.dataset.state = !d ? '' : ok ? 'ok' : d.length === full ? 'err' : 'typing';
        input.setAttribute('aria-invalid', String(field.dataset.state === 'err'));
      },

      /* ---------- 進階表單：檔案上傳佇列 [data-fq] ---------- */
      fqDrag(e, el, on) {
        e.preventDefault();
        el.toggleAttribute('data-drag', on);
      },
      fqDrop(e, el) {
        e.preventDefault();
        el.removeAttribute('data-drag');
        UIK.fqAdd(el.closest('[data-fq]'), e.dataTransfer.files);
      },
      fqPick(input) {
        UIK.fqAdd(input.closest('[data-fq]'), input.files);
        input.value = '';
      },
      fqSize(b) {
        return b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
      },
      fqIcon(name) {
        const ext = (name.split('.').pop() || '').toLowerCase();
        if (/^(png|jpe?g|gif|webp|svg)$/.test(ext)) return 'fa-file-image text-violet-500';
        if (ext === 'pdf') return 'fa-file-pdf text-rose-500';
        if (/^(zip|rar|7z)$/.test(ext)) return 'fa-file-zipper text-amber-500';
        if (/^(mp4|mov|webm)$/.test(ext)) return 'fa-file-video text-sky-500';
        if (/^(xlsx?|csv)$/.test(ext)) return 'fa-file-excel text-emerald-600';
        if (/^docx?$/.test(ext)) return 'fa-file-word text-blue-600';
        return 'fa-file-lines text-ink-faint';
      },
      fqAdd(g, files) {
        const list = g.querySelector('[data-fq-list]');
        const mb = +g.dataset.maxMb || 10;
        [...files].forEach((f) => {
          const big = f.size > mb * 1048576;
          const row = document.createElement('li');
          row.className = `flex items-center gap-3 p-3 rounded-xl border animate-fade-up ${big ? 'border-rose-500/40 bg-rose-500/[.04]' : 'border-line bg-surface'}`;
          row.innerHTML = `<span class="w-9 h-9 shrink-0 rounded-lg bg-subtle grid place-items-center"><i class="fa-solid ${UIK.fqIcon(f.name)}"></i></span><div class="flex-1 min-w-0"><p class="text-sm font-medium text-ink truncate">${esc(f.name)}</p>${big
            ? `<p class="text-[11px] text-rose-600 dark:text-rose-400"><i class="fa-solid fa-circle-exclamation mr-1"></i>${UIK.fqSize(f.size)}，超過 ${mb} MB 上限</p>`
            : `<div class="mt-1.5 h-1 rounded-full bg-subtle overflow-hidden"><div data-fq-bar class="h-full w-0 rounded-full bg-brand-600 transition-[width] duration-200"></div></div><p data-fq-meta class="mt-1 text-[11px] text-ink-faint tabular-nums">${UIK.fqSize(f.size)} · 上傳中 0%</p>`}</div><button type="button" aria-label="移除 ${esc(f.name)}" onclick="UIK.fqRemove(this)" class="w-7 h-7 rounded-lg grid place-items-center text-ink-faint hover:bg-subtle hover:text-ink"><i class="fa-solid fa-xmark text-xs"></i></button>`;
          list.appendChild(row);
          if (big) return;
          const bar = row.querySelector('[data-fq-bar]');
          const meta = row.querySelector('[data-fq-meta]');
          let p = 0;
          const timer = setInterval(() => {
            if (!row.isConnected) return clearInterval(timer);
            p = Math.min(100, p + 10 + Math.random() * 20);
            bar.style.width = p + '%';
            meta.textContent = `${UIK.fqSize(f.size)} · 上傳中 ${Math.round(p)}%`;
            if (p >= 100) {
              clearInterval(timer);
              bar.classList.replace('bg-brand-600', 'bg-emerald-500');
              meta.innerHTML = `${UIK.fqSize(f.size)} · <span class="text-emerald-600 dark:text-emerald-400"><i class="fa-solid fa-circle-check mr-0.5"></i>已完成</span>`;
            }
          }, 220);
        });
        UIK.fqSync(g);
      },
      fqRemove(btn) {
        const g = btn.closest('[data-fq]');
        btn.closest('li').remove();
        UIK.fqSync(g);
      },
      fqSync(g) {
        const n = g.querySelectorAll('[data-fq-list] li').length;
        g.querySelectorAll('[data-fq-count]').forEach((c) => (c.textContent = n));
        const empty = g.querySelector('[data-fq-empty]');
        if (empty) empty.classList.toggle('hidden', n > 0);
      },

      /* ---------- 進階表單：自動長高文字區與字數圓環 [data-as] ---------- */
      autosize(ta) {
        ta.style.height = 'auto';
        ta.style.height = Math.min(ta.scrollHeight, +ta.dataset.maxH || 240) + 'px';
        const g = ta.closest('[data-as]');
        if (!g) return;
        const max = +g.dataset.max || 280;
        const n = [...ta.value].length;
        const left = max - n;
        const warn = left <= Math.ceil(max * 0.1);
        const ring = g.querySelector('[data-as-ring]');
        if (ring) {
          const C = 2 * Math.PI * 9;
          ring.setAttribute('stroke-dasharray', `${(Math.min(n / max, 1) * C).toFixed(1)} ${C.toFixed(1)}`);
          ring.setAttribute('stroke', left < 0 ? '#f43f5e' : warn ? '#f59e0b' : '#4f46e5');
        }
        const out = g.querySelector('[data-as-left]');
        if (out) {
          out.textContent = left;
          out.classList.toggle('hidden', !warn);
          out.classList.toggle('text-rose-600', left < 0);
          out.classList.toggle('text-amber-600', left >= 0);
        }
        const btn = g.querySelector('[data-as-submit]');
        if (btn) btn.disabled = !ta.value.trim() || left < 0;
      },

      /* ---------- 進階表單：即時驗證 [data-lv] ---------- */
      lvSet(field, state, msg) {
        field.dataset.state = state;
        const m = field.querySelector('[data-lv-msg]');
        if (m) m.textContent = msg || '';
        const input = field.querySelector('[data-rule]');
        if (input) input.setAttribute('aria-invalid', String(state === 'err'));
        UIK.lvGate(field.closest('[data-lv]'));
      },
      lvPw(input) {
        const v = input.value;
        const r = { len: v.length >= 8, case: /[a-z]/.test(v) && /[A-Z]/.test(v), num: /\d/.test(v), sym: /[^A-Za-z0-9]/.test(v) };
        input.closest('[data-lv-field]').querySelectorAll('[data-lv-req]').forEach((li) => li.toggleAttribute('data-met', r[li.dataset.lvReq]));
        return Object.values(r).every(Boolean);
      },
      /* 驗證原則：正確時立即通過（及早給正面回饋），錯誤則等欄位失焦（touched）後才提示，避免輸入到一半就被打斷 */
      lvCheck(input, force) {
        const field = input.closest('[data-lv-field]');
        const v = input.value.trim();
        const rule = input.dataset.rule;
        const early = !force && !field.hasAttribute('data-touched');
        const quiet = (good, okMsg) => {
          if (good) UIK.lvSet(field, 'ok', okMsg);
          else if (field.dataset.state) UIK.lvSet(field, '', '');
        };
        if (rule === 'password') {
          const all = UIK.lvPw(input);
          if (early) return quiet(all, '');
          field.setAttribute('data-touched', '');
          return all ? UIK.lvSet(field, 'ok', '') : UIK.lvSet(field, 'err', v ? '密碼尚未符合所有條件' : '請輸入密碼');
        }
        if (rule === 'email') {
          const good = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
          if (early) return quiet(good, '格式正確');
          field.setAttribute('data-touched', '');
          if (!v) return UIK.lvSet(field, 'err', '請輸入電子郵件');
          return good ? UIK.lvSet(field, 'ok', '格式正確') : UIK.lvSet(field, 'err', '格式不正確，例如 name@example.com');
        }
        if (rule === 'username') {
          field.setAttribute('data-touched', '');
          clearTimeout(field._timer);
          if (!/^[a-z0-9_]{3,16}$/.test(v)) return UIK.lvSet(field, 'err', '需為 3–16 個小寫英文、數字或底線');
          UIK.lvSet(field, 'loading', '正在檢查是否可用…');
          field._timer = setTimeout(() => {
            if ((field.dataset.taken || '').split(',').includes(v)) UIK.lvSet(field, 'err', `「${v}」已經有人使用`);
            else UIK.lvSet(field, 'ok', '這個名稱可以使用');
          }, 600);
        }
      },
      lvGate(form) {
        const btn = form.querySelector('[data-lv-submit]');
        if (btn) btn.disabled = ![...form.querySelectorAll('[data-lv-field]')].every((f) => f.dataset.state === 'ok');
      },
      lvSubmit(e, form) {
        e.preventDefault();
        if (![...form.querySelectorAll('[data-lv-field]')].every((f) => f.dataset.state === 'ok')) return;
        form.setAttribute('data-done', '');
      },
      lvReset(btn) {
        const form = btn.closest('[data-lv]');
        form.removeAttribute('data-done');
        form.reset();
        form.querySelectorAll('[data-lv-field]').forEach((f) => {
          f.removeAttribute('data-touched');
          f.dataset.state = '';
          const m = f.querySelector('[data-lv-msg]');
          if (m) m.textContent = '';
          const pw = f.querySelector('[data-rule=password]');
          if (pw) UIK.lvPw(pw);
        });
        UIK.lvGate(form);
      },

      /* ---------- 進階表單：多步驟精靈 [data-wz] ---------- */
      wzRender(g) {
        const s = +g.dataset.step || 1;
        const total = +g.dataset.total || 3;
        g.querySelectorAll('[data-wz-panel]').forEach((p) => p.classList.toggle('hidden', p.dataset.wzPanel !== String(s)));
        g.querySelectorAll('[data-wz-ind]').forEach((ind) => {
          const n = +ind.dataset.wzInd;
          ind.dataset.state = n < s ? 'done' : n === s ? 'now' : 'next';
          if (n === s) ind.setAttribute('aria-current', 'step');
          else ind.removeAttribute('aria-current');
        });
        const bar = g.querySelector('[data-wz-bar]');
        if (bar) bar.style.width = (s > total ? 100 : ((s - 1) / (total - 1)) * 100) + '%';
        const nav = g.querySelector('[data-wz-nav]');
        if (nav) nav.classList.toggle('hidden', s > total);
        const back = g.querySelector('[data-wz-back]');
        if (back) back.classList.toggle('invisible', s === 1);
        const label = g.querySelector('[data-wz-label]');
        if (label) label.textContent = s === total ? '送出申請' : '下一步';
        if (s === total) {
          g.querySelectorAll('[data-wz-sum]').forEach((o) => {
            const name = o.dataset.wzSum;
            const f = g.querySelector(`[name="${name}"]:checked`) || g.querySelector(`[name="${name}"]:not([type=radio])`);
            o.textContent = (f && f.value) || '—';
          });
        }
      },
      wzGo(btn, d) {
        const g = btn.closest('[data-wz]');
        const s = +g.dataset.step || 1;
        if (d > 0) {
          let first = null;
          g.querySelectorAll(`[data-wz-panel="${s}"] [required]`).forEach((i) => {
            const v = i.value.trim();
            const bad = !v || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v));
            i.setAttribute('aria-invalid', String(bad));
            const f = i.closest('[data-wz-field]');
            if (f) f.toggleAttribute('data-err', bad);
            if (bad && !first) first = i;
          });
          if (first) return first.focus();
        }
        g.dataset.step = Math.max(1, s + d);
        UIK.wzRender(g);
      },
      wzReset(btn) {
        const g = btn.closest('[data-wz]');
        g.dataset.step = 1;
        g.querySelectorAll('input:not([type=radio])').forEach((i) => (i.value = ''));
        UIK.wzRender(g);
      },

      /* ---------- 進階表單：行內編輯 [data-ie] ---------- */
      ieEdit(btn) {
        const g = btn.closest('[data-ie]');
        g.setAttribute('data-editing', '');
        const input = g.querySelector('[data-ie-input]');
        input.value = g.querySelector('[data-ie-value]').textContent.trim();
        input.setAttribute('aria-invalid', 'false');
        input.focus();
        if (input.select) input.select();
      },
      ieSave(el) {
        const g = el.closest('[data-ie]');
        const input = g.querySelector('[data-ie-input]');
        const v = input.value.trim();
        const bad = (input.required && !v) || (input.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v));
        input.setAttribute('aria-invalid', String(bad));
        if (bad) return input.focus();
        g.querySelector('[data-ie-value]').textContent = v || '—';
        g.removeAttribute('data-editing');
        g.setAttribute('data-saved', '');
        setTimeout(() => g.removeAttribute('data-saved'), 1600);
        g.querySelector('[data-ie-trigger]').focus({ preventScroll: true });
      },
      ieCancel(el) {
        const g = el.closest('[data-ie]');
        g.removeAttribute('data-editing');
        g.querySelector('[data-ie-trigger]').focus({ preventScroll: true });
      },
      ieKey(e, input) {
        if (e.key === 'Enter') {
          e.preventDefault();
          UIK.ieSave(input);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          UIK.ieCancel(input);
        }
      },

      /* ---------- 工作常用：月曆 + 24 小時制時間 [data-dt] ---------- */
      dtPad(n) {
        return String(n).padStart(2, '0');
      },
      dtFmt(k, h, m) {
        const d = UIK.dpParse(k);
        return `${d.getFullYear()}/${UIK.dtPad(d.getMonth() + 1)}/${UIK.dtPad(d.getDate())}（${'日一二三四五六'[d.getDay()]}）${UIK.dtPad(h)}:${UIK.dtPad(m)}`;
      },
      dtNowSlot(g) {
        const step = +g.dataset.step || 5;
        const n = new Date();
        let m = Math.ceil(n.getMinutes() / step) * step;
        let h = n.getHours();
        if (m >= 60) {
          m = 0;
          h++;
        }
        if (h > 23) {
          n.setDate(n.getDate() + 1);
          h = 0;
        }
        return { date: UIK.dpKey(n), h, m };
      },
      dtMin(g) {
        return g.hasAttribute('data-no-past') ? UIK.dtNowSlot(g) : null;
      },
      dtFix(g) {
        const min = UIK.dtMin(g);
        const d = g._draft;
        if (min && (d.date < min.date || (d.date === min.date && d.h * 60 + d.m < min.h * 60 + min.m))) {
          if (d.date < min.date) d.date = min.date;
          if (d.h * 60 + d.m < min.h * 60 + min.m) {
            d.h = min.h;
            d.m = min.m;
          }
        }
      },
      dtOpen(trigger) {
        const g = trigger.closest('[data-dt]');
        const v = g.dataset.value;
        g._draft = v ? { date: v.slice(0, 10), h: +v.slice(11, 13), m: +v.slice(14, 16) } : UIK.dtNowSlot(g);
        UIK.dtFix(g);
        g.dataset.view = g._draft.date.slice(0, 7);
        UIK.menu(trigger);
        /* 先顯示浮層再繪製，時、分欄才量得到高度並捲到目前選取的時間 */
        UIK.dtRender(g, true);
      },
      dtNav(btn, delta) {
        const g = btn.closest('[data-dt]');
        const v = UIK.dpParse(g.dataset.view);
        v.setMonth(v.getMonth() + delta);
        g.dataset.view = UIK.dpKey(v).slice(0, 7);
        UIK.dtRender(g);
      },
      dtPick(btn, part, val) {
        const g = btn.closest('[data-dt]');
        if (part === 'date') g._draft.date = val;
        else g._draft[part] = +val;
        UIK.dtFix(g);
        UIK.dtRender(g, part === 'date');
      },
      dtRender(g, scroll) {
        const d = g._draft;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const min = UIK.dtMin(g);
        const v = UIK.dpParse(g.dataset.view);
        const y = v.getFullYear();
        const mo = v.getMonth();
        g.querySelector('[data-dt-title]').textContent = `${y} 年 ${mo + 1} 月`;
        let html = '<span></span>'.repeat(new Date(y, mo, 1).getDay());
        for (let i = 1, n = new Date(y, mo + 1, 0).getDate(); i <= n; i++) {
          const date = new Date(y, mo, i);
          const k = UIK.dpKey(date);
          const sel = d.date === k;
          const isToday = +date === +today;
          const dis = min && k < min.date;
          html += `<button type="button" ${dis ? 'disabled' : ''} ${sel ? 'aria-pressed="true"' : ''} aria-label="${UIK.dpFmt(date)}${isToday ? '，今天' : ''}" onclick="UIK.dtPick(this,'date','${k}')" class="relative mx-auto w-8 h-8 rounded-full text-[13px] tabular-nums transition ${sel ? 'bg-brand-600 text-white font-semibold' : dis ? 'text-ink-faint/40 cursor-not-allowed' : `hover:bg-subtle ${isToday ? 'font-semibold text-brand-600 dark:text-brand-400' : 'text-ink'}`}">${i}${isToday ? `<span class="absolute left-1/2 bottom-0.5 -translate-x-1/2 w-1 h-1 rounded-full ${sel ? 'bg-white' : 'bg-brand-600'}"></span>` : ''}</button>`;
        }
        g.querySelector('[data-dt-grid]').innerHTML = html;
        const prev = g.querySelector('[data-dt-prev]');
        if (prev && min) prev.disabled = UIK.dpKey(v).slice(0, 7) <= min.date.slice(0, 7);
        const step = +g.dataset.step || 5;
        const col = (part, count, inc) => {
          const box = g.querySelector(`[data-dt-${part === 'h' ? 'hours' : 'mins'}]`);
          let out = '';
          for (let x = 0; x < count; x += inc) {
            const dis = min && d.date === min.date && (part === 'h' ? x < min.h : d.h * 60 + x < min.h * 60 + min.m);
            const sel = d[part] === x;
            out += `<button type="button" role="option" aria-selected="${sel}" ${dis ? 'disabled' : ''} onclick="UIK.dtPick(this,'${part}',${x})" class="block w-full h-8 rounded-md text-sm tabular-nums ${sel ? 'bg-brand-600 text-white font-semibold' : dis ? 'text-ink-faint/40 cursor-not-allowed' : 'text-ink hover:bg-subtle'}">${UIK.dtPad(x)}</button>`;
          }
          box.innerHTML = out;
          if (scroll) {
            const s = box.querySelector('[aria-selected="true"]');
            if (s) box.scrollTop = s.offsetTop - box.clientHeight / 2 + s.offsetHeight / 2;
          }
        };
        col('h', 24, 1);
        col('m', 60, step);
        g.querySelector('[data-dt-preview]').textContent = UIK.dtFmt(d.date, d.h, d.m);
      },
      dtNow(btn) {
        const g = btn.closest('[data-dt]');
        g._draft = UIK.dtNowSlot(g);
        g.dataset.view = g._draft.date.slice(0, 7);
        UIK.dtRender(g, true);
      },
      dtClose(g) {
        g.querySelector('[data-menu]').classList.add('hidden');
        const t = g.querySelector('[data-dt-trigger]');
        t.setAttribute('aria-expanded', 'false');
        t.focus({ preventScroll: true });
      },
      dtApply(btn) {
        const g = btn.closest('[data-dt]');
        const d = g._draft;
        g.dataset.value = `${d.date}T${UIK.dtPad(d.h)}:${UIK.dtPad(d.m)}`;
        UIK.dtShow(g);
        UIK.dtClose(g);
      },
      dtShow(g) {
        const v = g.dataset.value;
        const out = g.querySelector('[data-dt-display]');
        const hidden = g.querySelector('input[type=hidden]');
        const clear = g.querySelector('[data-dt-clear]');
        if (v) {
          out.textContent = UIK.dtFmt(v.slice(0, 10), +v.slice(11, 13), +v.slice(14, 16));
          out.classList.remove('text-ink-faint');
        } else {
          out.textContent = g.dataset.placeholder || '選擇日期與時間';
          out.classList.add('text-ink-faint');
        }
        if (hidden) hidden.value = v || '';
        if (clear) clear.classList.toggle('hidden', !v);
      },
      dtClear(btn) {
        const g = btn.closest('[data-dt]');
        delete g.dataset.value;
        UIK.dtShow(g);
      },

      /* ---------- 工作常用：分段式日期時間輸入 [data-seg] ---------- */
      segRange: { y: [1900, 2100], M: [1, 12], d: [1, 31], h: [0, 23], m: [0, 59] },
      segParts(g) {
        return [...g.querySelectorAll('[data-seg-part]')];
      },
      segMaxDay(g) {
        const v = (p) => +g.querySelector(`[data-seg-part="${p}"]`).value;
        return v('y') && v('M') ? new Date(v('y'), v('M'), 0).getDate() : 31;
      },
      segMove(input, dir) {
        const parts = UIK.segParts(input.closest('[data-seg]'));
        const next = parts[parts.indexOf(input) + dir];
        if (next) {
          next.focus();
          next.select();
        }
      },
      segInput(input) {
        const p = input.dataset.segPart;
        const len = p === 'y' ? 4 : 2;
        input.value = input.value.replace(/\D/g, '').slice(0, len);
        const v = input.value;
        const firstMax = { M: 1, d: 3, h: 2, m: 5 }[p];
        if (v.length === 1 && firstMax !== undefined && +v > firstMax) input.value = '0' + v;
        if (input.value.length === len) {
          UIK.segClamp(input);
          UIK.segMove(input, 1);
        }
        UIK.segCheck(input.closest('[data-seg]'));
      },
      segClamp(input) {
        const g = input.closest('[data-seg]');
        const p = input.dataset.segPart;
        if (!input.value) return;
        let [lo, hi] = UIK.segRange[p];
        if (p === 'd') hi = UIK.segMaxDay(g);
        const n = Math.min(hi, Math.max(lo, +input.value));
        input.value = p === 'y' ? String(n) : UIK.dtPad(n);
      },
      segKey(e, input) {
        const g = input.closest('[data-seg]');
        const p = input.dataset.segPart;
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          let [lo, hi] = UIK.segRange[p];
          if (p === 'd') hi = UIK.segMaxDay(g);
          const now = new Date();
          const base = { y: now.getFullYear(), M: now.getMonth() + 1, d: now.getDate(), h: now.getHours(), m: 0 }[p];
          let n = input.value === '' ? base : +input.value + (e.key === 'ArrowUp' ? 1 : -1);
          if (p === 'y') n = Math.min(hi, Math.max(lo, n));
          else if (n > hi) n = lo;
          else if (n < lo) n = hi;
          input.value = p === 'y' ? String(n) : UIK.dtPad(n);
          if (p === 'y' || p === 'M') {
            const day = g.querySelector('[data-seg-part="d"]');
            UIK.segClamp(day);
          }
          UIK.segCheck(g);
        } else if (e.key === 'ArrowRight' && input.selectionStart === input.value.length) {
          e.preventDefault();
          UIK.segMove(input, 1);
        } else if (e.key === 'ArrowLeft' && input.selectionStart === 0) {
          e.preventDefault();
          UIK.segMove(input, -1);
        } else if (e.key === 'Backspace' && !input.value) {
          e.preventDefault();
          UIK.segMove(input, -1);
        }
      },
      segBlur(input) {
        if (input.value && input.dataset.segPart !== 'y') {
          if (input.value.length === 1) input.value = UIK.dtPad(+input.value);
          UIK.segClamp(input);
        }
        UIK.segCheck(input.closest('[data-seg]'));
      },
      segCheck(g) {
        const v = {};
        UIK.segParts(g).forEach((i) => (v[i.dataset.segPart] = i.value));
        const out = g.querySelector('[data-seg-out]');
        const hidden = g.querySelector('input[type=hidden]');
        const filled = v.y.length === 4 && v.M && v.d && v.h !== '' && v.m !== '';
        if (!filled) {
          g.dataset.state = '';
          out.textContent = '';
          if (hidden) hidden.value = '';
          return;
        }
        const date = new Date(+v.y, +v.M - 1, +v.d, +v.h, +v.m);
        if (date.getMonth() !== +v.M - 1) {
          g.dataset.state = 'err';
          out.textContent = `${+v.M} 月沒有 ${+v.d} 日`;
          return;
        }
        const t = new Date();
        t.setHours(0, 0, 0, 0);
        const day = new Date(date);
        day.setHours(0, 0, 0, 0);
        const diff = Math.round((day - t) / 86400000);
        const rel = diff === 0 ? '今天' : diff === 1 ? '明天' : diff === -1 ? '昨天' : diff > 0 ? `${diff} 天後` : `${-diff} 天前`;
        g.dataset.state = 'ok';
        out.textContent = `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日 星期${'日一二三四五六'[date.getDay()]} ${UIK.dtPad(date.getHours())}:${UIK.dtPad(date.getMinutes())} · ${rel}`;
        if (hidden) hidden.value = `${v.y}-${UIK.dtPad(+v.M)}-${UIK.dtPad(+v.d)}T${UIK.dtPad(+v.h)}:${UIK.dtPad(+v.m)}`;
      },
      segSet(btn, dayOffset, hhmm) {
        const g = btn.closest('[data-seg]');
        const d = new Date();
        d.setDate(d.getDate() + dayOffset);
        const [h, m] = hhmm.split(':');
        const val = { y: String(d.getFullYear()), M: UIK.dtPad(d.getMonth() + 1), d: UIK.dtPad(d.getDate()), h, m };
        UIK.segParts(g).forEach((i) => (i.value = val[i.dataset.segPart]));
        UIK.segCheck(g);
      },
      segClear(btn) {
        const g = btn.closest('[data-seg]');
        UIK.segParts(g).forEach((i) => (i.value = ''));
        UIK.segCheck(g);
        UIK.segParts(g)[0].focus();
      },

      /* ---------- 工作常用：圖片上傳（Ctrl+V 貼上）[data-paste] ---------- */
      imgErr(g, msg) {
        const e = g.querySelector('[data-img-err]');
        if (!e) return;
        e.textContent = msg;
        e.classList.toggle('hidden', !msg);
        clearTimeout(g._errTimer);
        if (msg) g._errTimer = setTimeout(() => e.classList.add('hidden'), 3500);
      },
      imgAccept(g, files) {
        const mb = +g.dataset.maxMb || 5;
        const list = [...files];
        const ok = list.filter((f) => /^image\/(png|jpe?g|gif|webp)$/.test(f.type) && f.size <= mb * 1048576);
        const notImg = list.filter((f) => !/^image\//.test(f.type)).length;
        const big = list.filter((f) => /^image\//.test(f.type) && f.size > mb * 1048576).length;
        UIK.imgErr(g, notImg ? '只接受 PNG、JPG、GIF、WebP 圖片' : big ? `圖片超過 ${mb} MB 上限` : '');
        return ok;
      },
      imgDrag(e, el, on) {
        e.preventDefault();
        el.toggleAttribute('data-drag', on);
      },
      imgDrop(e, el) {
        e.preventDefault();
        el.removeAttribute('data-drag');
        UIK.imgAdd(el.closest('[data-paste]'), e.dataTransfer.files);
      },
      imgPick(input) {
        UIK.imgAdd(input.closest('[data-paste]'), input.files);
        input.value = '';
      },
      imgAdd(g, files) {
        const ok = UIK.imgAccept(g, files);
        if (!ok.length) return;
        if (g.hasAttribute('data-multi')) return UIK.imgsAdd(g, ok);
        const f = ok[0];
        if (g._url) URL.revokeObjectURL(g._url);
        g._url = URL.createObjectURL(f);
        const img = g.querySelector('[data-img-preview]');
        img.src = g._url;
        img.alt = f.name;
        g.setAttribute('data-has', '');
        const meta = g.querySelector('[data-img-meta]');
        const name = g.querySelector('[data-img-name]');
        if (name) name.textContent = f.name || '剪貼簿圖片.png';
        meta.textContent = UIK.fqSize(f.size);
        img.onload = () => (meta.textContent = `${img.naturalWidth} × ${img.naturalHeight} px · ${UIK.fqSize(f.size)}`);
      },
      imgRemove(btn) {
        const g = btn.closest('[data-paste]');
        if (g._url) URL.revokeObjectURL(g._url);
        g._url = null;
        g.querySelector('[data-img-preview]').removeAttribute('src');
        g.removeAttribute('data-has');
        g.focus({ preventScroll: true });
      },
      imgsAdd(g, files) {
        const max = +g.dataset.max || 6;
        const grid = g.querySelector('[data-imgs-grid]');
        const room = max - grid.querySelectorAll('[data-imgs-tile]').length;
        if (files.length > room) UIK.imgErr(g, `最多 ${max} 張，已略過 ${files.length - Math.max(room, 0)} 張`);
        files.slice(0, Math.max(room, 0)).forEach((f) => {
          const url = URL.createObjectURL(f);
          const tile = document.createElement('figure');
          tile.dataset.imgsTile = '';
          tile._url = url;
          tile.className = 'group/tile relative aspect-square rounded-xl overflow-hidden border border-line bg-subtle animate-fade-up';
          tile.innerHTML = `<img src="${url}" alt="${esc(f.name || '貼上的圖片')}" class="w-full h-full object-cover"><span data-imgs-cover class="hidden absolute left-1.5 top-1.5 px-1.5 py-0.5 rounded bg-ink/85 text-canvas text-[10px] font-semibold">封面</span><div class="absolute inset-0 flex items-end justify-center gap-1 p-1.5 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover/tile:opacity-100 group-focus-within/tile:opacity-100 transition"><button type="button" data-imgs-setcover onclick="UIK.imgsCover(this)" aria-label="設為封面" class="h-7 px-2 rounded-md bg-white/90 text-zinc-900 text-[11px] font-medium"><i class="fa-solid fa-star text-[9px] mr-1"></i>封面</button><button type="button" onclick="UIK.imgsRemove(this)" aria-label="刪除這張圖片" class="w-7 h-7 rounded-md bg-white/90 text-rose-600 grid place-items-center"><i class="fa-solid fa-trash-can text-[11px]"></i></button></div>`;
          grid.insertBefore(tile, grid.querySelector('[data-imgs-add]'));
        });
        UIK.imgsSync(g);
      },
      imgsCover(btn) {
        const tile = btn.closest('[data-imgs-tile]');
        tile.parentElement.prepend(tile);
        UIK.imgsSync(tile.closest('[data-paste]'));
      },
      imgsRemove(btn) {
        const tile = btn.closest('[data-imgs-tile]');
        const g = tile.closest('[data-paste]');
        if (tile._url) URL.revokeObjectURL(tile._url);
        tile.remove();
        UIK.imgsSync(g);
      },
      imgsSync(g) {
        const tiles = [...g.querySelectorAll('[data-imgs-tile]')];
        const max = +g.dataset.max || 6;
        tiles.forEach((t, i) => {
          t.querySelector('[data-imgs-cover]').classList.toggle('hidden', i !== 0);
          t.querySelector('[data-imgs-setcover]').classList.toggle('hidden', i === 0);
        });
        g.querySelectorAll('[data-imgs-count]').forEach((c) => (c.textContent = tiles.length));
        const add = g.querySelector('[data-imgs-add]');
        if (add) add.classList.toggle('hidden', tiles.length >= max);
        g.toggleAttribute('data-has', tiles.length > 0);
      },

      /* ---------- 工作常用：完成進度編輯 [data-pg] / [data-pgi] ---------- */
      pgTone(v) {
        return v >= 100 ? ['#10b981', '已完成', 'emerald'] : v >= 70 ? ['#4f46e5', '即將完成', 'brand'] : v >= 30 ? ['#f59e0b', '進行中', 'amber'] : ['#f43f5e', '起步中', 'rose'];
      },
      pgClamp(v) {
        const n = Math.round(+v);
        return isNaN(n) ? 0 : Math.min(100, Math.max(0, n));
      },
      pgSet(g, raw, from) {
        const v = UIK.pgClamp(raw);
        g.dataset.value = v;
        const [color, label, tone] = UIK.pgTone(v);
        g.style.setProperty('--pc', color);
        g.style.setProperty('--p', v + '%');
        const ring = g.querySelector('[data-pg-ring]');
        if (ring) {
          const C = 2 * Math.PI * +ring.getAttribute('r');
          ring.setAttribute('stroke-dasharray', `${((v / 100) * C).toFixed(1)} ${C.toFixed(1)}`);
          ring.setAttribute('stroke', color);
        }
        g.querySelectorAll('[data-pg-num]').forEach((n) => (n.textContent = v));
        const st = g.querySelector('[data-pg-status]');
        if (st) {
          st.textContent = label;
          st.dataset.tone = tone;
        }
        const range = g.querySelector('[data-pg-range]');
        if (range && from !== 'range') range.value = v;
        const input = g.querySelector('[data-pg-input]');
        if (input && from !== 'input') input.value = v;
        g.querySelectorAll('[data-pg-quick]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.pgQuick === v)));
        const dirty = String(v) !== g.dataset.saved;
        g.toggleAttribute('data-dirty', dirty);
        g.querySelectorAll('[data-pg-save],[data-pg-reset]').forEach((b) => (b.disabled = !dirty));
      },
      pgStep(btn, d) {
        const g = btn.closest('[data-pg]');
        UIK.pgSet(g, +g.dataset.value + d);
      },
      pgSave(btn) {
        const g = btn.closest('[data-pg]');
        g.dataset.saved = g.dataset.value;
        const up = g.querySelector('[data-pg-updated]');
        if (up) {
          const n = new Date();
          up.textContent = `今天 ${UIK.dtPad(n.getHours())}:${UIK.dtPad(n.getMinutes())} 由你更新`;
        }
        g.setAttribute('data-just-saved', '');
        setTimeout(() => g.removeAttribute('data-just-saved'), 1600);
        UIK.pgSet(g, g.dataset.value);
      },
      pgReset(btn) {
        const g = btn.closest('[data-pg]');
        UIK.pgSet(g, g.dataset.saved);
      },
      pgiPaint(row) {
        const v = +row.dataset.value;
        const [color, , tone] = UIK.pgTone(v);
        row.querySelector('[data-pgi-bar]').style.width = v + '%';
        row.querySelector('[data-pgi-bar]').style.background = color;
        row.querySelector('[data-pgi-num]').textContent = v + '%';
        row.dataset.tone = tone;
      },
      pgiEdit(btn) {
        const row = btn.closest('[data-pgi]');
        row.setAttribute('data-editing', '');
        const input = row.querySelector('[data-pgi-input]');
        input.value = row.dataset.value;
        input.setAttribute('aria-invalid', 'false');
        input.focus();
        input.select();
      },
      pgiStep(btn, d) {
        const input = btn.closest('[data-pgi]').querySelector('[data-pgi-input]');
        input.value = UIK.pgClamp((+input.value || 0) + d);
        input.focus();
      },
      pgiKey(e, input) {
        if (e.key === 'Enter') {
          e.preventDefault();
          UIK.pgiSave(input);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          UIK.pgiCancel(input);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          input.value = UIK.pgClamp((+input.value || 0) + (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1));
        }
      },
      pgiSave(el) {
        const row = el.closest('[data-pgi]');
        const input = row.querySelector('[data-pgi-input]');
        const raw = input.value.trim();
        const n = Number(raw);
        if (raw === '' || isNaN(n) || n < 0 || n > 100) {
          input.setAttribute('aria-invalid', 'true');
          return input.focus();
        }
        row.dataset.value = Math.round(n);
        row.removeAttribute('data-editing');
        UIK.pgiPaint(row);
        row.setAttribute('data-saved', '');
        setTimeout(() => row.removeAttribute('data-saved'), 1500);
        UIK.pgiAvg(row.closest('[data-pgi-list]'));
        row.querySelector('[data-pgi-trigger]').focus({ preventScroll: true });
      },
      pgiCancel(el) {
        const row = el.closest('[data-pgi]');
        row.removeAttribute('data-editing');
        row.querySelector('[data-pgi-trigger]').focus({ preventScroll: true });
      },
      pgiAvg(list) {
        if (!list) return;
        const rows = [...list.querySelectorAll('[data-pgi]')];
        const avg = Math.round(rows.reduce((s, r) => s + +r.dataset.value, 0) / rows.length);
        list.querySelectorAll('[data-pgi-avg]').forEach((a) => (a.textContent = avg + '%'));
        const bar = list.querySelector('[data-pgi-avgbar]');
        if (bar) bar.style.width = avg + '%';
        list.querySelectorAll('[data-pgi-done]').forEach((d) => (d.textContent = rows.filter((r) => +r.dataset.value >= 100).length));
      },

      /* ---------- 工作常用：按鈕式單選下拉（含搜尋）[data-ss] ---------- */
      ssOpts(g) {
        return [...g.querySelectorAll('[data-ss-opt]')];
      },
      ssOpen(trigger) {
        const g = trigger.closest('[data-ss]');
        const search = g.querySelector('[data-ss-search]');
        search.value = '';
        UIK.ssFilter(search);
        UIK.menu(trigger);
        if (!g.querySelector('[data-menu]').classList.contains('hidden')) {
          search.focus({ preventScroll: true });
          const sel = UIK.ssOpts(g).find((o) => o.getAttribute('aria-selected') === 'true');
          if (sel) UIK.ssActive(g, sel);
        }
      },
      ssTrigKey(e, trigger) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
          e.preventDefault();
          UIK.ssOpen(trigger);
        }
      },
      ssActive(g, opt) {
        UIK.ssOpts(g).forEach((o) => o.toggleAttribute('data-active', o === opt));
        const s = g.querySelector('[data-ss-search]');
        if (opt) {
          s.setAttribute('aria-activedescendant', opt.id);
          opt.scrollIntoView({ block: 'nearest' });
        } else s.removeAttribute('aria-activedescendant');
      },
      ssFilter(input) {
        const g = input.closest('[data-ss]');
        const q = input.value.trim().toLowerCase();
        let first = null;
        let hits = 0;
        UIK.ssOpts(g).forEach((o) => {
          const label = o.dataset.label;
          const idx = label.toLowerCase().indexOf(q);
          const hit = !q || idx >= 0 || (o.dataset.keywords || '').toLowerCase().includes(q);
          o.classList.toggle('hidden', !hit);
          const t = o.querySelector('[data-ss-text]');
          t.innerHTML = q && idx >= 0 ? esc(label.slice(0, idx)) + '<mark class="bg-transparent text-brand-600 dark:text-brand-400 font-semibold">' + esc(label.slice(idx, idx + q.length)) + '</mark>' + esc(label.slice(idx + q.length)) : esc(label);
          if (hit) {
            hits++;
            if (!first) first = o;
          }
        });
        g.querySelectorAll('[data-ss-group]').forEach((gr) => gr.classList.toggle('hidden', !gr.querySelector('[data-ss-opt]:not(.hidden)')));
        const empty = g.querySelector('[data-ss-empty]');
        if (empty) empty.classList.toggle('hidden', hits > 0);
        UIK.ssActive(g, first);
      },
      ssKey(e, input) {
        const g = input.closest('[data-ss]');
        const vis = UIK.ssOpts(g).filter((o) => !o.classList.contains('hidden'));
        const cur = vis.findIndex((o) => o.hasAttribute('data-active'));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!vis.length) return;
          const n = vis.length;
          UIK.ssActive(g, vis[e.key === 'ArrowDown' ? (cur + 1) % n : (cur - 1 + n) % n]);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (cur >= 0) UIK.ssPick(vis[cur]);
        } else if (e.key === 'Tab') {
          UIK.ssClose(g, false);
        }
      },
      ssPick(opt) {
        const g = opt.closest('[data-ss]');
        UIK.ssOpts(g).forEach((o) => o.setAttribute('aria-selected', String(o === opt)));
        g.dataset.value = opt.dataset.value;
        UIK.ssShow(g);
        UIK.ssClose(g, true);
      },
      ssShow(g) {
        const sel = UIK.ssOpts(g).find((o) => o.getAttribute('aria-selected') === 'true');
        const d = g.querySelector('[data-ss-display]');
        const hidden = g.querySelector('input[type=hidden]');
        if (sel) {
          d.innerHTML = sel.querySelector('[data-ss-show]').innerHTML;
          d.classList.remove('text-ink-faint');
        } else {
          d.textContent = g.dataset.placeholder || '請選擇';
          d.classList.add('text-ink-faint');
        }
        if (hidden) hidden.value = sel ? sel.dataset.value : '';
      },
      ssClose(g, focus) {
        g.querySelector('[data-menu]').classList.add('hidden');
        const t = g.querySelector('[data-ss-trigger]');
        t.setAttribute('aria-expanded', 'false');
        if (focus) t.focus({ preventScroll: true });
      },

      /* ---------- 工作常用：遠端搜尋單選（模擬 API）[data-rs] ---------- */
      rsSrc(g) {
        return [...g.querySelectorAll('[data-rs-src] [data-rs-item]')];
      },
      rsRow(g, item, q, i) {
        const hl = (s) => {
          const idx = q ? s.toLowerCase().indexOf(q) : -1;
          return idx >= 0 ? esc(s.slice(0, idx)) + '<mark class="bg-amber-300/40 text-ink rounded-sm">' + esc(s.slice(idx, idx + q.length)) + '</mark>' + esc(s.slice(idx + q.length)) : esc(s);
        };
        const d = item.dataset;
        const sel = g.dataset.value === d.value;
        return `<div role="option" id="rs-${d.value}-${i}" data-rs-opt="${d.value}" aria-selected="${sel}" onmousedown="event.preventDefault()" onclick="UIK.rsPick(this)" class="group flex items-center gap-3 px-2.5 h-12 rounded-lg cursor-pointer hover:bg-subtle data-[active]:bg-subtle"><span class="w-8 h-8 shrink-0 rounded-full ${d.color} text-white grid place-items-center text-xs font-semibold">${esc(d.name[0])}</span><span class="flex-1 min-w-0"><span class="block text-sm text-ink truncate">${hl(d.name)} <span class="text-[11px] text-ink-faint">· ${hl(d.dept)}</span></span><span class="block text-[11px] text-ink-faint truncate">${hl(d.email)}</span></span><i class="fa-solid fa-check text-xs text-brand-600 dark:text-brand-400 opacity-0 group-aria-selected:opacity-100"></i></div>`;
      },
      rsOpen(trigger) {
        const g = trigger.closest('[data-rs]');
        UIK.menu(trigger);
        if (!g.querySelector('[data-menu]').classList.contains('hidden')) {
          const s = g.querySelector('[data-rs-search]');
          s.value = '';
          UIK.rsRender(g, '');
          s.focus({ preventScroll: true });
        }
      },
      rsInput(input) {
        const g = input.closest('[data-rs]');
        const q = input.value.trim().toLowerCase();
        clearTimeout(g._timer);
        if (!q) return UIK.rsRender(g, '');
        g.querySelector('[data-rs-loading]').classList.remove('hidden');
        g.querySelector('[data-rs-results]').classList.add('hidden');
        g.querySelector('[data-rs-status]').textContent = '搜尋中…';
        g._timer = setTimeout(() => UIK.rsRender(g, q), +g.dataset.delay || 450);
      },
      rsRender(g, q) {
        const box = g.querySelector('[data-rs-results]');
        g.querySelector('[data-rs-loading]').classList.add('hidden');
        box.classList.remove('hidden');
        const status = g.querySelector('[data-rs-status]');
        let items;
        let head;
        if (!q) {
          const recent = (g.dataset.recent || '').split(',').filter(Boolean);
          items = recent.map((id) => UIK.rsSrc(g).find((i) => i.dataset.value === id)).filter(Boolean);
          head = '最近選擇';
        } else {
          items = UIK.rsSrc(g).filter((i) => [i.dataset.name, i.dataset.email, i.dataset.dept].join(' ').toLowerCase().includes(q));
          head = `找到 ${items.length} 位成員`;
        }
        status.textContent = q ? head : '';
        box.innerHTML = items.length
          ? `<p class="px-2.5 pt-1.5 pb-1 text-[11px] font-semibold text-ink-faint">${head}</p>` + items.map((it, i) => UIK.rsRow(g, it, q, i)).join('')
          : `<div class="px-3 py-6 text-center text-sm text-ink-faint"><i class="fa-solid fa-user-slash block mb-2 text-base"></i>找不到「${esc(q)}」<p class="mt-1 text-xs">可以試試輸入姓名、電子郵件或部門</p></div>`;
        const first = box.querySelector('[data-rs-opt]');
        if (first) first.setAttribute('data-active', '');
      },
      rsKey(e, input) {
        const g = input.closest('[data-rs]');
        const opts = [...g.querySelectorAll('[data-rs-results] [data-rs-opt]')];
        const cur = opts.findIndex((o) => o.hasAttribute('data-active'));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!opts.length) return;
          const n = opts.length;
          const next = e.key === 'ArrowDown' ? (cur + 1) % n : (cur - 1 + n) % n;
          opts.forEach((o, i) => o.toggleAttribute('data-active', i === next));
          opts[next].scrollIntoView({ block: 'nearest' });
          input.setAttribute('aria-activedescendant', opts[next].id);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (cur >= 0) UIK.rsPick(opts[cur]);
        }
      },
      rsPick(opt) {
        const g = opt.closest('[data-rs]');
        const id = opt.dataset.rsOpt;
        g.dataset.value = id;
        const recent = [id, ...(g.dataset.recent || '').split(',').filter((x) => x && x !== id)].slice(0, 3);
        g.dataset.recent = recent.join(',');
        UIK.rsShow(g);
        g.querySelector('[data-menu]').classList.add('hidden');
        const t = g.querySelector('[data-rs-trigger]');
        t.setAttribute('aria-expanded', 'false');
        t.focus({ preventScroll: true });
      },
      rsShow(g) {
        const item = UIK.rsSrc(g).find((i) => i.dataset.value === g.dataset.value);
        const d = g.querySelector('[data-rs-display]');
        const clear = g.querySelector('[data-rs-clear]');
        const hidden = g.querySelector('input[type=hidden]');
        if (item) {
          const x = item.dataset;
          d.innerHTML = `<span class="w-6 h-6 shrink-0 rounded-full ${x.color} text-white grid place-items-center text-[10px] font-semibold">${esc(x.name[0])}</span><span class="truncate text-ink">${esc(x.name)}</span><span class="truncate text-xs text-ink-faint">${esc(x.email)}</span>`;
        } else d.innerHTML = `<i class="fa-solid fa-user-plus text-xs text-ink-faint"></i><span class="text-ink-faint">${esc(g.dataset.placeholder || '指派負責人')}</span>`;
        if (clear) clear.classList.toggle('hidden', !item);
        if (hidden) hidden.value = item ? item.dataset.value : '';
      },
      rsClear(btn) {
        const g = btn.closest('[data-rs]');
        delete g.dataset.value;
        UIK.rsShow(g);
        g.querySelector('[data-rs-trigger]').focus({ preventScroll: true });
      },

      init(root) {
        const r = root || document;
        r.querySelectorAll('[data-dt]').forEach((g) => UIK.dtShow(g));
        r.querySelectorAll('[data-seg]').forEach((g) => UIK.segCheck(g));
        r.querySelectorAll('[data-paste][data-multi]').forEach((g) => UIK.imgsSync(g));
        r.querySelectorAll('[data-pg]').forEach((g) => {
          if (g.dataset.saved === undefined) g.dataset.saved = g.dataset.value;
          UIK.pgSet(g, g.dataset.value);
        });
        r.querySelectorAll('[data-pgi]').forEach((row) => UIK.pgiPaint(row));
        r.querySelectorAll('[data-pgi-list]').forEach((l) => UIK.pgiAvg(l));
        r.querySelectorAll('[data-ss]').forEach((g) => UIK.ssShow(g));
        r.querySelectorAll('[data-rs]').forEach((g) => UIK.rsShow(g));
        r.querySelectorAll('[data-cb]').forEach((g) => UIK.cbRestore(g));
        r.querySelectorAll('[data-tg]').forEach((g) => UIK.tgSync(g));
        r.querySelectorAll('[data-tf]').forEach((g) => UIK.tfSync(g));
        r.querySelectorAll('[data-as] textarea').forEach((t) => UIK.autosize(t));
        r.querySelectorAll('[data-lv]').forEach((f) => {
          f.querySelectorAll('[data-rule=password]').forEach((i) => UIK.lvPw(i));
          UIK.lvGate(f);
        });
        r.querySelectorAll('[data-wz]').forEach((g) => UIK.wzRender(g));
        r.querySelectorAll('[data-fq]').forEach((g) => UIK.fqSync(g));
        (root || document).querySelectorAll('[data-ms]').forEach((g) => {
          UIK.msSync(g);
          UIK.msRender(g);
        });
        (root || document).querySelectorAll('[data-tri]').forEach((g) => UIK.tri(g.querySelector('[data-tri-item]')));
        (root || document).querySelectorAll('[data-pick]').forEach((g) => UIK.indicator(g));
        (root || document).querySelectorAll('[data-range] input[type=range]').forEach((i) => UIK.range(i));
      },
    };

    const closeMenu = (m) => {
      m.classList.add('hidden');
      const t = m.parentElement.querySelector(':scope > [aria-expanded]');
      if (t) t.setAttribute('aria-expanded', 'false');
    };
    document.addEventListener('click', (e) => {
      /* 被點擊的元素若已在元件重繪時移除（例如月曆日期），代表點擊發生在元件內，不視為外部點擊 */
      if (!e.target.isConnected) return;
      document.querySelectorAll('[data-menu]:not(.hidden):not([data-static])').forEach((m) => {
        if (!m.parentElement.contains(e.target)) closeMenu(m);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = [...document.querySelectorAll(['ms', 'dp', 'dt', 'ss', 'rs'].map((k) => `[data-${k}] [data-menu]:not(.hidden)`).join(','))];
      open.forEach((m) => {
        closeMenu(m);
        const t = m.parentElement.querySelector(':scope > [data-ms-trigger], :scope > [data-dp-trigger], :scope > [data-dt-trigger], :scope > [data-ss-trigger], :scope > [data-rs-trigger]');
        if (t) t.focus({ preventScroll: true });
      });
      if (open.length) e.stopPropagation();
    }, true);
    /* Ctrl+V 貼上圖片：送到目前聚焦或滑鼠所在的 [data-paste] 區塊 */
    let pasteZone = null;
    document.addEventListener('pointerover', (e) => {
      const z = e.target.closest && e.target.closest('[data-paste]');
      if (z) pasteZone = z;
    });
    document.addEventListener('paste', (e) => {
      const active = document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-paste]');
      const zone = active || (pasteZone && pasteZone.isConnected && pasteZone.matches(':hover') ? pasteZone : null);
      if (!zone) return;
      const files = [...((e.clipboardData && e.clipboardData.files) || [])];
      if (!files.length) {
        if (active) UIK.imgErr(zone, '剪貼簿裡沒有圖片，請先複製或截圖');
        return;
      }
      e.preventDefault();
      UIK.imgAdd(zone, files);
    });
    /* 視窗尺寸改變時只重新計算滑動指示條，避免重設使用者正在輸入或已選取的狀態 */
    window.addEventListener('resize', () => document.querySelectorAll('[data-pick]').forEach((g) => UIK.indicator(g)));
    window.UIK = UIK;
  }

  window.KIT = { config: KIT_CONFIG, css: KIT_CSS, install: installKit };
  if (window.tailwind) window.tailwind.config = KIT_CONFIG;
  const style = document.createElement('style');
  style.textContent = KIT_CSS;
  document.head.appendChild(style);
  installKit();
})();
