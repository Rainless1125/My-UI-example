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

      init(root) {
        const r = root || document;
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
      document.querySelectorAll('[data-menu]:not(.hidden):not([data-static])').forEach((m) => {
        if (!m.parentElement.contains(e.target)) closeMenu(m);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = [...document.querySelectorAll('[data-ms] [data-menu]:not(.hidden), [data-dp] [data-menu]:not(.hidden)')];
      open.forEach((m) => {
        closeMenu(m);
        const t = m.parentElement.querySelector(':scope > [data-ms-trigger], :scope > [data-dp-trigger]');
        if (t) t.focus({ preventScroll: true });
      });
      if (open.length) e.stopPropagation();
    }, true);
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
