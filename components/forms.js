(function () {
  const field = 'w-full h-10 px-3 rounded-[10px] border border-line bg-surface text-sm text-ink placeholder:text-ink-faint shadow-sm focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 transition';
  const searchBox = (attrs, ph) => `<label class="relative block"><i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-ink-faint"></i><input type="search" ${attrs} placeholder="${ph}" aria-label="${ph}" class="w-full h-9 pl-8 pr-3 rounded-lg bg-subtle border border-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:bg-surface focus:border-line"></label>`;
  const kbd = (inner) => `<kbd class="inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded border border-line bg-surface text-[10px] font-sans text-ink-soft">${inner}</kbd>`;

  (window.UI_ATLAS = window.UI_ATLAS || []).push({
    id: 'forms',
    name: '進階表單',
    en: 'Advanced Form Controls',
    icon: 'fa-solid fa-pen-to-square',
    desc: '可搜尋下拉、標籤自動完成、穿梭框、日期選擇、輸入遮罩、上傳佇列、即時驗證、多步驟精靈與行內編輯。每一款都能實際操作，並完整處理鍵盤操作、驗證與錯誤狀態。',
    items: [
      {
        name: '可搜尋單選下拉',
        en: 'Searchable Combobox',
        tags: ['Combobox', '鍵盤操作'],
        spec: [
          '可直接輸入搜尋的單選下拉：輸入框左側為 fa-earth-asia 圖示，focus 時展開完整清單並全選既有文字；輸入時即時過濾，中文名稱與英文關鍵字（例如 japan）都能搜尋，符合的字詞以主色粗體標示。',
          '鍵盤：上下方向鍵移動高亮項目（自動捲動到可見範圍）、Enter 選取、Esc 取消並還原為原本選取的值；滑鼠點選項目時不會讓輸入框失去焦點。已選項目右側顯示 fa-check，欄位右側有清除按鈕。',
          '無符合項目時顯示「找不到符合的國家」。使用 role="combobox"、aria-expanded、aria-controls、aria-activedescendant 與 role="listbox" / role="option"、aria-selected，讓螢幕閱讀器正確朗讀。',
        ],
        html: `<div data-cb class="relative w-80 h-[380px]">
  <label for="cb-country" class="block mb-1.5 text-sm font-medium text-ink">國家或地區</label>
  <div class="relative">
    <i class="fa-solid fa-earth-asia absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-faint pointer-events-none"></i>
    <input id="cb-country" data-cb-input role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="cb-country-list" autocomplete="off" placeholder="輸入以搜尋，例如 Japan" onfocus="UIK.cbFocus(this)" oninput="UIK.cbInput(this)" onkeydown="UIK.cbKey(event,this)" onblur="UIK.cbBlur(this)" class="${field} pl-9 pr-16">
    <button type="button" data-cb-clear onclick="UIK.cbClear(this)" aria-label="清除選取" class="hidden absolute right-8 top-1/2 -translate-y-1/2 w-6 h-6 grid place-items-center text-ink-faint hover:text-ink"><i class="fa-solid fa-circle-xmark text-xs"></i></button>
    <i class="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-ink-faint pointer-events-none"></i>
  </div>
  <div data-cb-list id="cb-country-list" role="listbox" aria-label="國家或地區" class="hidden absolute left-0 right-0 mt-1.5 z-20 max-h-60 overflow-y-auto p-1.5 rounded-xl border border-line bg-surface shadow-lift thin-scroll">
${[['TW', '台灣', 'taiwan', true], ['JP', '日本', 'japan'], ['KR', '韓國', 'korea'], ['SG', '新加坡', 'singapore'], ['HK', '香港', 'hong kong'], ['US', '美國', 'united states usa'], ['CA', '加拿大', 'canada'], ['GB', '英國', 'united kingdom uk'], ['DE', '德國', 'germany'], ['FR', '法國', 'france'], ['AU', '澳洲', 'australia']].map(([v, n, k, sel]) => `    <div role="option" id="cbo-${v.toLowerCase()}" data-cb-opt data-value="${v}" data-label="${n}" data-keywords="${k}" aria-selected="${sel ? 'true' : 'false'}" onmousedown="event.preventDefault()" onclick="UIK.cbPick(this)" class="group flex items-center gap-2.5 h-9 px-2.5 rounded-lg cursor-pointer text-sm text-ink hover:bg-subtle data-[active]:bg-subtle"><span data-cb-text class="flex-1">${n}</span><span class="text-[11px] font-mono text-ink-faint">${v}</span><i class="fa-solid fa-check w-3 text-xs text-brand-600 dark:text-brand-400 opacity-0 group-aria-selected:opacity-100"></i></div>`).join('\n')}
    <p data-cb-empty class="hidden px-3 py-6 text-center text-sm text-ink-faint"><i class="fa-solid fa-magnifying-glass-minus block mb-2 text-base"></i>找不到符合的國家</p>
  </div>
  <p class="mt-2 flex items-center gap-1.5 text-xs text-ink-faint">${kbd('<i class="fa-solid fa-arrow-up text-[8px]"></i>')}${kbd('<i class="fa-solid fa-arrow-down text-[8px]"></i>')}移動 ${kbd('Enter')}選取 ${kbd('Esc')}取消</p>
</div>`,
      },
      {
        name: '自動完成標籤輸入',
        en: 'Creatable Tag Input',
        tags: ['Tags', '自動完成'],
        spec: [
          '輸入框內以膠囊標籤顯示已加入的項目，focus 時下方展開建議清單（排除已加入的項目、依輸入文字過濾，最多 6 筆）；輸入的文字不在建議中時，清單最後出現「建立「…」」選項。',
          '鍵盤：上下方向鍵切換建議、Enter 或逗號加入、輸入框為空時按 Backspace 刪除最後一個標籤、Esc 關閉建議。重複加入時不新增，而是讓既有標籤閃一下 amber 外框提示。',
          '最多 6 個標籤，達到上限時右下角的「N / 6」轉為 amber，再嘗試加入會短暫轉為 rose 色；每個標籤有 fa-xmark 移除按鈕，移除後焦點回到輸入框。',
        ],
        html: `<div data-tg data-max="6" data-suggest="UI 設計,UX 研究,前端開發,後端開發,資料分析,產品管理,行銷企劃,專案管理,DevOps,機器學習,技術寫作,品牌設計" data-chip="inline-flex items-center gap-1 h-7 pl-2.5 pr-1 rounded-md bg-brand-500/10 text-brand-700 dark:text-brand-300 text-xs font-medium transition" class="relative w-[360px] max-w-full h-[340px]">
  <label for="tg-skill" class="block mb-1.5 text-sm font-medium text-ink">專長領域</label>
  <div onclick="this.querySelector('input').focus()" class="flex flex-wrap items-center gap-1.5 min-h-10 p-1.5 rounded-[10px] border border-line bg-surface shadow-sm cursor-text focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15 transition">
    <span data-tg-chips class="contents">${['UI 設計', '前端開發'].map((t) => `<span data-tg-val="${t}" class="inline-flex items-center gap-1 h-7 pl-2.5 pr-1 rounded-md bg-brand-500/10 text-brand-700 dark:text-brand-300 text-xs font-medium transition">${t}<button type="button" aria-label="移除 ${t}" onclick="UIK.tgRemove(this)" class="w-4 h-4 rounded grid place-items-center opacity-60 hover:opacity-100"><i class="fa-solid fa-xmark text-[9px]"></i></button></span>`).join('')}</span>
    <input id="tg-skill" data-tg-input role="combobox" aria-autocomplete="list" aria-expanded="false" autocomplete="off" placeholder="輸入後按 Enter" onfocus="UIK.tgList(this.closest('[data-tg]'))" oninput="UIK.tgList(this.closest('[data-tg]'))" onkeydown="UIK.tgKey(event,this)" onblur="UIK.tgBlur(this)" class="flex-1 min-w-[110px] h-7 px-1.5 bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none">
  </div>
  <div data-tg-list role="listbox" aria-label="建議標籤" class="hidden absolute left-0 right-0 mt-1.5 z-20 max-h-56 overflow-y-auto p-1.5 rounded-xl border border-line bg-surface shadow-lift"></div>
  <p class="mt-2 flex items-center justify-between text-xs text-ink-faint"><span class="flex items-center gap-1">${kbd('Enter')}加入 ${kbd('<i class="fa-solid fa-delete-left text-[9px]"></i>')}刪除最後一個</span><span data-tg-limit class="transition-colors"><span data-tg-count>2</span> / 6</span></p>
</div>`,
      },
      {
        name: '雙欄穿梭框',
        en: 'Transfer List',
        tags: ['Transfer', '欄位設定'],
        wide: true,
        spec: [
          '左右兩個清單面板（可用欄位 / 已顯示欄位），中間為兩顆方向按鈕（fa-chevron-right 移到右側、fa-chevron-left 移回左側），沒有勾選項目時按鈕停用。',
          '每個面板頂部為三態全選核取方塊（全選、部分、未選，只作用於目前搜尋結果）、面板標題與「已勾選 / 總數」計數，下方為搜尋框與可捲動的項目清單；清單為空或搜尋無結果時顯示提示文字。',
          '項目為核取方塊、圖示與名稱，勾選的項目背景為淡主色；搬移後自動取消勾選，並保留搜尋框內容。',
        ],
        html: `<div data-tf class="w-full max-w-2xl grid grid-cols-[1fr_auto_1fr] items-center gap-3">
${[['left', '可用欄位', [['fa-hashtag', '訂單編號'], ['fa-user', '客戶名稱'], ['fa-envelope', '電子郵件'], ['fa-phone', '電話'], ['fa-location-dot', '寄送地址'], ['fa-tag', '優惠代碼']]], ['right', '已顯示欄位', [['fa-calendar', '下單日期'], ['fa-dollar-sign', '訂單金額'], ['fa-circle-half-stroke', '付款狀態']]]].map(([side, title, items]) => `  <div data-tf-side="${side}" class="rounded-2xl border border-line bg-surface shadow-sm overflow-hidden">
    <div class="flex items-center gap-2.5 px-3 h-11 border-b border-line bg-subtle/50"><input type="checkbox" data-tf-all onchange="UIK.tfAll(this)" aria-label="全選${title}" class="w-4 h-4 accent-brand-600"><span class="flex-1 text-sm font-semibold text-ink">${title}</span><span data-tf-count class="text-[11px] text-ink-faint tabular-nums">0 / 0</span></div>
    <div class="p-2 border-b border-line">${searchBox('oninput="UIK.tfFilter(this)"', '搜尋欄位')}</div>
    <div data-tf-list class="h-48 overflow-y-auto p-1.5 thin-scroll">
      <p data-tf-empty class="hidden px-3 py-8 text-center text-xs text-ink-faint">沒有項目</p>
${items.map(([ic, n]) => `      <label data-tf-item class="flex items-center gap-2.5 h-9 px-2.5 rounded-lg cursor-pointer text-sm text-ink hover:bg-subtle has-[:checked]:bg-brand-500/[.07]"><input type="checkbox" onchange="UIK.tfSync(this.closest('[data-tf]'))" class="w-4 h-4 accent-brand-600"><i class="fa-solid ${ic} w-4 text-center text-xs text-ink-faint"></i>${n}</label>`).join('\n')}
    </div>
  </div>${side === 'left' ? `
  <div class="flex flex-col gap-2">
    <button type="button" data-tf-move="right" onclick="UIK.tfMove(this)" aria-label="移到已顯示欄位" class="w-9 h-9 rounded-lg border border-line bg-surface grid place-items-center text-ink-soft hover:text-ink hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none transition"><i class="fa-solid fa-chevron-right text-xs"></i></button>
    <button type="button" data-tf-move="left" onclick="UIK.tfMove(this)" aria-label="移回可用欄位" class="w-9 h-9 rounded-lg border border-line bg-surface grid place-items-center text-ink-soft hover:text-ink hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none transition"><i class="fa-solid fa-chevron-left text-xs"></i></button>
  </div>` : ''}`).join('\n')}
</div>`,
      },
      {
        name: '日期選擇器',
        en: 'Date Picker',
        tags: ['日期', '月曆'],
        spec: [
          '外觀像輸入框的觸發按鈕（fa-regular fa-calendar 圖示與「選擇日期」提示），點擊展開月曆浮層；選取後顯示「2026 年 12 月 18 日（五）」格式並出現清除按鈕。',
          '月曆標題為年月與上一月 / 下一月按鈕，下方為星期列與日期網格；今天以主色文字加小圓點標示，選取日為主色實心圓，週末為較淡的文字，過去的日期停用（目前月份時「上一月」按鈕也停用）。',
          '底部為「今天、明天、下週一」快捷按鈕。點擊外部或按 Esc 關閉並把焦點還給觸發按鈕；每個日期按鈕有完整的 aria-label（例如「2026 年 12 月 12 日（六），今天」）。',
        ],
        html: `<div data-dp data-no-past data-placeholder="選擇日期" class="w-80 h-[440px]">
  <p class="mb-1.5 text-sm font-medium text-ink">預約日期</p>
  <div class="relative">
    <button type="button" data-dp-trigger onclick="UIK.dpOpen(this)" aria-haspopup="dialog" aria-expanded="false" class="w-full h-10 pl-9 pr-10 rounded-[10px] border border-line bg-surface text-left text-sm shadow-sm focus:outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 aria-expanded:border-brand-500 aria-expanded:ring-4 aria-expanded:ring-brand-500/15 transition">
      <i class="fa-regular fa-calendar absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"></i><span data-dp-display class="text-ink-faint">選擇日期</span>
    </button>
    <button type="button" data-dp-clear onclick="UIK.dpClear(this)" aria-label="清除日期" class="hidden absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 grid place-items-center text-ink-faint hover:text-ink"><i class="fa-solid fa-circle-xmark text-xs"></i></button>
    <input type="hidden" name="date">
    <div data-menu role="dialog" aria-label="選擇日期" class="hidden absolute left-0 top-full mt-1.5 z-20 w-[300px] p-3 rounded-2xl border border-line bg-surface shadow-lift animate-fade-up">
      <div class="flex items-center justify-between mb-2"><button type="button" data-dp-prev onclick="UIK.dpNav(this,-1)" aria-label="上一個月" class="w-8 h-8 rounded-lg grid place-items-center text-ink-soft hover:bg-subtle disabled:opacity-30 disabled:pointer-events-none"><i class="fa-solid fa-chevron-left text-xs"></i></button><span data-dp-title class="text-sm font-semibold text-ink" aria-live="polite"></span><button type="button" onclick="UIK.dpNav(this,1)" aria-label="下一個月" class="w-8 h-8 rounded-lg grid place-items-center text-ink-soft hover:bg-subtle"><i class="fa-solid fa-chevron-right text-xs"></i></button></div>
      <div class="grid grid-cols-7 text-center text-[11px] text-ink-faint mb-1">${'日一二三四五六'.split('').map((d) => `<span class="h-7 leading-7">${d}</span>`).join('')}</div>
      <div data-dp-grid class="grid grid-cols-7 gap-y-0.5"></div>
      <div class="mt-2 pt-2 border-t border-line flex gap-1.5 text-xs font-medium">${[['today', '今天'], ['tomorrow', '明天'], ['nextMon', '下週一']].map(([k, t]) => `<button type="button" onclick="UIK.dpQuick(this,'${k}')" class="h-7 px-2.5 rounded-md bg-subtle text-ink-soft hover:text-ink">${t}</button>`).join('')}</div>
    </div>
  </div>
</div>`,
      },
      {
        name: '格式化輸入遮罩',
        en: 'Masked Inputs',
        tags: ['遮罩', '信用卡'],
        spec: [
          '輸入時自動加上分隔符號：手機號碼格式為「0912-345-678」、信用卡號每 4 碼一組（American Express 為 4-6-5）、到期日為「MM / YY」；只接受數字，多餘的字元會被忽略。',
          '信用卡號依開頭自動辨識卡別並切換右側圖示（Visa、Mastercard、American Express、JCB，未知時為一般卡片圖示），輸入完整後以 Luhn 檢查碼驗證；到期日月份超過 12 會自動修正，輸入 2–9 開頭時自動補 0，並檢查是否已過期。',
          '每個欄位輸入完整且正確時右側顯示 emerald fa-circle-check 與「格式正確」，完整但錯誤時邊框轉 rose 並顯示具體錯誤訊息；使用 inputmode="numeric" 與 autocomplete（tel、cc-number、cc-exp）方便手機輸入與自動填入。',
        ],
        html: `<div class="w-80 space-y-4">
${[['mk-phone', '手機號碼', 'phone', 'fa-mobile-screen', '0912-345-678', 'tel', '請輸入 09 開頭的 10 碼手機號碼'], ['mk-card', '信用卡號', 'card', '', '1234 5678 9012 3456', 'cc-number', '卡號驗證失敗，請再確認一次'], ['mk-exp', '到期日', 'expiry', 'fa-regular fa-calendar', 'MM / YY', 'cc-exp', '這張卡片已經過期']].map(([id, label, type, icon, ph, ac, err]) => `  <div data-mk-field class="group">
    <label for="${id}" class="block mb-1.5 text-sm font-medium text-ink">${label}</label>
    <div class="relative">
      ${type === 'card' ? '<span class="absolute right-10 top-1/2 -translate-y-1/2 leading-none pointer-events-none"><i data-mk-brand class="fa-regular fa-credit-card text-ink-faint text-xl"></i></span>' : `<i class="${icon.startsWith('fa-regular') ? icon : 'fa-solid ' + icon} absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-faint pointer-events-none"></i>`}
      <input id="${id}" data-mask="${type}" inputmode="numeric" autocomplete="${ac}" placeholder="${ph}" oninput="UIK.mask(this)" class="${field} ${type === 'card' ? 'pl-3 pr-20 tracking-wide' : 'pl-9 pr-10'} font-mono tabular-nums group-data-[state=ok]:border-emerald-500 group-data-[state=err]:border-rose-500 group-data-[state=err]:focus:ring-rose-500/15 group-data-[state=ok]:focus:ring-emerald-500/15">
      <i class="hidden group-data-[state=ok]:block fa-solid fa-circle-check absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"></i><i class="hidden group-data-[state=err]:block fa-solid fa-circle-exclamation absolute right-3 top-1/2 -translate-y-1/2 text-rose-500"></i>
    </div>
    <p class="hidden group-data-[state=ok]:block mt-1.5 text-xs text-emerald-600 dark:text-emerald-400">格式正確</p><p role="alert" class="hidden group-data-[state=err]:block mt-1.5 text-xs text-rose-600 dark:text-rose-400">${err}</p>
  </div>`).join('\n')}
  <p class="text-[11px] text-ink-faint"><i class="fa-solid fa-lightbulb mr-1 text-amber-500"></i>可試試卡號 4242 4242 4242 4242</p>
</div>`,
      },
      {
        name: '拖放上傳佇列',
        en: 'Drag & Drop Upload Queue',
        tags: ['上傳', '拖放'],
        spec: [
          '上方為虛線外框的拖放區（包住隱藏的 file input，可點擊選擇或直接拖曳多個檔案），拖曳經過時邊框與背景轉為主色淡色調、圖示放大。',
          '下方為上傳佇列：每個檔案顯示依副檔名決定的彩色圖示（圖片、PDF、壓縮檔、影片、試算表、文件）、檔名、細進度條與「大小 · 上傳中 N%」，完成後進度條轉 emerald 並顯示「已完成」。',
          '超過 10 MB 的檔案以 rose 底色標示並顯示錯誤原因、不進行上傳；每列右側有移除按鈕，標題列顯示目前檔案數量，佇列為空時顯示提示文字。',
        ],
        html: `<div data-fq data-max-mb="10" class="w-[420px] max-w-full">
  <label ondragover="UIK.fqDrag(event,this,true)" ondragenter="UIK.fqDrag(event,this,true)" ondragleave="UIK.fqDrag(event,this,false)" ondrop="UIK.fqDrop(event,this)" class="group flex flex-col items-center gap-2 px-6 py-6 rounded-2xl border-2 border-dashed border-line bg-surface text-center cursor-pointer hover:border-brand-400 data-[drag]:border-brand-500 data-[drag]:bg-brand-500/[.06] transition">
    <span class="w-11 h-11 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 grid place-items-center text-lg transition-transform group-data-[drag]:scale-110"><i class="fa-solid fa-cloud-arrow-up"></i></span>
    <span class="text-sm text-ink">拖曳檔案到這裡，或<span class="font-semibold text-brand-600 dark:text-brand-400">點擊選擇</span></span>
    <span class="text-xs text-ink-faint">可一次選擇多個檔案，單檔上限 10 MB</span>
    <input type="file" multiple onchange="UIK.fqPick(this)" class="sr-only">
  </label>
  <div class="mt-4 flex items-center justify-between text-xs"><span class="font-semibold text-ink">上傳佇列</span><span class="text-ink-faint"><span data-fq-count>1</span> 個檔案</span></div>
  <ul data-fq-list class="mt-2 space-y-2" aria-live="polite">
    <li class="flex items-center gap-3 p-3 rounded-xl border border-line bg-surface"><span class="w-9 h-9 shrink-0 rounded-lg bg-subtle grid place-items-center"><i class="fa-solid fa-file-pdf text-rose-500"></i></span><div class="flex-1 min-w-0"><p class="text-sm font-medium text-ink truncate">合約草稿.pdf</p><div class="mt-1.5 h-1 rounded-full bg-subtle overflow-hidden"><div class="h-full w-full rounded-full bg-emerald-500"></div></div><p class="mt-1 text-[11px] text-ink-faint">1.8 MB · <span class="text-emerald-600 dark:text-emerald-400"><i class="fa-solid fa-circle-check mr-0.5"></i>已完成</span></p></div><button type="button" aria-label="移除 合約草稿.pdf" onclick="UIK.fqRemove(this)" class="w-7 h-7 rounded-lg grid place-items-center text-ink-faint hover:bg-subtle hover:text-ink"><i class="fa-solid fa-xmark text-xs"></i></button></li>
  </ul>
  <p data-fq-empty class="hidden mt-2 py-4 text-center text-xs text-ink-faint">尚未加入任何檔案</p>
</div>`,
      },
      {
        name: '自動長高文字區',
        en: 'Autosize Textarea with Counter',
        tags: ['文字區', '字數'],
        spec: [
          '貼文撰寫框：左側頭像，右側為無邊框的多行文字區，輸入時高度隨內容自動增加（最高 240px 後才出現捲軸），不會出現兩行就要捲動的情況。',
          '底部工具列右側為 SVG 字數圓環（半徑 9px），依已用比例填滿：一般為主色，剩餘 10% 以內轉 amber 並在圓環左側顯示剩餘字數，超過上限轉 rose 並顯示負數。',
          '內容為空白或超過上限時「發佈」按鈕停用；字數以 Unicode 字元計算，中文與表情符號都算一個字。',
        ],
        html: `<div data-as data-max="140" class="w-[440px] max-w-full p-4 rounded-2xl border border-line bg-surface shadow-sm">
  <div class="flex gap-3">
    <span class="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-white grid place-items-center text-sm font-semibold">晴</span>
    <textarea rows="1" aria-label="撰寫貼文" placeholder="有什麼新鮮事？" oninput="UIK.autosize(this)" class="flex-1 min-h-[40px] pt-2 bg-transparent text-[15px] leading-relaxed text-ink placeholder:text-ink-faint resize-none focus:outline-none">今天終於把設計系統的色彩 Token 整理完了，下一步是把元件文件補齊，讓工程師交接時不用再猜間距。</textarea>
  </div>
  <div class="mt-3 pt-3 border-t border-line flex items-center gap-1 text-brand-600 dark:text-brand-400">
    <button type="button" aria-label="加入圖片" class="w-8 h-8 rounded-full grid place-items-center hover:bg-brand-500/10"><i class="fa-regular fa-image"></i></button>
    <button type="button" aria-label="插入投票" class="w-8 h-8 rounded-full grid place-items-center hover:bg-brand-500/10"><i class="fa-solid fa-square-poll-horizontal"></i></button>
    <button type="button" aria-label="加入地點" class="w-8 h-8 rounded-full grid place-items-center hover:bg-brand-500/10"><i class="fa-solid fa-location-dot"></i></button>
    <span class="ml-auto flex items-center gap-2"><span data-as-left class="hidden text-xs font-semibold tabular-nums"></span>
    <svg viewBox="0 0 24 24" class="w-6 h-6 -rotate-90" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="rgb(var(--line))" stroke-width="2.5"/><circle data-as-ring cx="12" cy="12" r="9" fill="none" stroke="#4f46e5" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="0 56.5"/></svg></span>
    <span class="w-px h-6 mx-2 bg-line"></span>
    <button type="button" data-as-submit class="h-9 px-4 rounded-full bg-ink text-canvas text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed">發佈</button>
  </div>
</div>`,
      },
      {
        name: '即時驗證註冊表單',
        en: 'Live Validation Form',
        tags: ['驗證', '註冊'],
        spec: [
          '採用「正確立即回饋、錯誤延後提示」原則：電子郵件與密碼一輸入正確就立即顯示通過，錯誤訊息則等欄位失焦後才出現（避免使用者還在輸入就看到錯誤），之後每次輸入即時更新；使用者名稱邊輸入邊檢查格式，格式正確時顯示旋轉圖示與「正在檢查是否可用…」，0.6 秒後回報可用或「已經有人使用」（示範：admin、atlas、test 已被使用）。',
          '密碼欄位下方為四項條件清單（至少 8 個字元、包含大小寫、包含數字、包含符號），符合的條件即時轉為 emerald 並把圓圈換成勾勾；密碼欄位右側有顯示 / 隱藏切換。',
          '每個欄位依狀態顯示 emerald / rose 邊框與右側圖示，錯誤訊息以 role="alert" 宣告；所有欄位都通過前「建立帳號」按鈕保持停用，送出後顯示成功畫面與「重新填寫」按鈕。',
        ],
        html: `<form data-lv onsubmit="UIK.lvSubmit(event,this)" novalidate class="group/form w-[360px] max-w-full p-6 rounded-[20px] border border-line bg-surface shadow-soft">
  <div class="group-data-[done]/form:hidden space-y-4">
    <h4 class="font-semibold text-ink">建立帳號</h4>
    ${[['email', 'lv-email', '電子郵件', 'email', 'you@company.com', 'oninput="UIK.lvCheck(this)" onblur="UIK.lvCheck(this,true)"', ''], ['username', 'lv-user', '使用者名稱', 'text', 'atlas_designer', 'oninput="UIK.lvCheck(this,true)"', 'data-taken="admin,atlas,test"']].map(([rule, id, label, type, ph, ev, extra]) => `<div data-lv-field ${extra} class="group">
      <label for="${id}" class="block mb-1.5 text-sm font-medium text-ink">${label}</label>
      <div class="relative"><input id="${id}" type="${type}" data-rule="${rule}" placeholder="${ph}" autocomplete="${rule === 'email' ? 'email' : 'username'}" ${ev} class="${field} pr-9 group-data-[state=ok]:border-emerald-500 group-data-[state=err]:border-rose-500 group-data-[state=err]:focus:ring-rose-500/15"><i class="hidden group-data-[state=loading]:block fa-solid fa-circle-notch fa-spin absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-faint"></i><i class="hidden group-data-[state=ok]:block fa-solid fa-circle-check absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"></i><i class="hidden group-data-[state=err]:block fa-solid fa-circle-exclamation absolute right-3 top-1/2 -translate-y-1/2 text-rose-500"></i></div>
      <p data-lv-msg role="alert" class="mt-1.5 text-xs empty:hidden text-ink-faint group-data-[state=ok]:text-emerald-600 dark:group-data-[state=ok]:text-emerald-400 group-data-[state=err]:text-rose-600 dark:group-data-[state=err]:text-rose-400"></p>
    </div>`).join('\n    ')}
    <div data-lv-field class="group">
      <label for="lv-pw" class="block mb-1.5 text-sm font-medium text-ink">密碼</label>
      <div class="relative"><input id="lv-pw" type="password" data-rule="password" autocomplete="new-password" placeholder="設定密碼" oninput="UIK.lvCheck(this)" onblur="UIK.lvCheck(this,true)" class="${field} pr-10 group-data-[state=ok]:border-emerald-500 group-data-[state=err]:border-rose-500 group-data-[state=err]:focus:ring-rose-500/15"><button type="button" onclick="UIK.pw(this)" aria-label="顯示或隱藏密碼" class="absolute right-1 top-1 w-8 h-8 rounded-lg grid place-items-center text-ink-faint hover:text-ink hover:bg-subtle"><i class="fa-regular fa-eye text-sm"></i></button></div>
      <ul class="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">${[['len', '至少 8 個字元'], ['case', '包含大小寫字母'], ['num', '包含數字'], ['sym', '包含符號']].map(([k, t]) => `<li data-lv-req="${k}" class="group/req flex items-center gap-1.5 text-ink-faint data-[met]:text-emerald-600 dark:data-[met]:text-emerald-400 transition-colors"><i class="fa-regular fa-circle text-[10px] group-data-[met]/req:hidden"></i><i class="fa-solid fa-circle-check text-[10px] hidden group-data-[met]/req:inline"></i>${t}</li>`).join('')}</ul>
      <p data-lv-msg role="alert" class="mt-1.5 text-xs empty:hidden text-rose-600 dark:text-rose-400"></p>
    </div>
    <button type="submit" data-lv-submit disabled class="w-full h-10 rounded-[10px] bg-ink text-canvas text-sm font-medium hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed transition">建立帳號</button>
  </div>
  <div class="hidden group-data-[done]/form:block py-6 text-center" aria-live="polite">
    <span class="mx-auto w-12 h-12 rounded-full bg-emerald-500 text-white grid place-items-center text-lg"><i class="fa-solid fa-check"></i></span>
    <p class="mt-4 font-semibold text-ink">帳號建立完成</p><p class="mt-1 text-sm text-ink-soft">驗證信已寄到你的信箱。</p>
    <button type="button" onclick="UIK.lvReset(this)" class="mt-5 h-9 px-4 rounded-[10px] border border-line text-sm font-medium text-ink hover:bg-subtle">重新填寫</button>
  </div>
</form>`,
      },
      {
        name: '多步驟表單精靈',
        en: 'Multi-step Form Wizard',
        tags: ['步驟', '精靈'],
        spec: [
          '頂部為三個步驟指示（基本資料、選擇方案、確認送出）與連接的進度條：已完成步驟為 emerald fa-check，目前步驟為主色實心並帶 aria-current="step"，未來步驟為灰色。',
          '按「下一步」時只驗證目前步驟的必填欄位：空白或電子郵件格式錯誤的欄位邊框轉 rose、顯示錯誤訊息並自動聚焦到第一個錯誤欄位，全部正確才前進；第一步隱藏「上一步」按鈕，返回時保留已填內容。',
          '最後一步以清單摘要前面填寫的姓名、電子郵件與方案，按鈕文字改為「送出申請」；送出後顯示完成畫面與「重新開始」按鈕。',
        ],
        html: `<div data-wz data-step="1" data-total="3" class="w-[420px] max-w-full p-6 rounded-[20px] border border-line bg-surface shadow-soft">
  <div class="relative">
    <div class="absolute left-[16.6%] right-[16.6%] top-4 h-0.5 bg-line"><div data-wz-bar class="h-full w-0 bg-emerald-500 transition-all duration-500"></div></div>
    <ol class="relative grid grid-cols-3 text-center">${['基本資料', '選擇方案', '確認送出'].map((t, i) => `<li data-wz-ind="${i + 1}" class="group flex flex-col items-center gap-1.5"><span class="w-8 h-8 rounded-full grid place-items-center text-xs font-semibold border-2 transition bg-surface border-line text-ink-faint group-data-[state=now]:bg-brand-600 group-data-[state=now]:border-brand-600 group-data-[state=now]:text-white group-data-[state=done]:bg-emerald-500 group-data-[state=done]:border-emerald-500 group-data-[state=done]:text-white"><span class="group-data-[state=done]:hidden">${i + 1}</span><i class="fa-solid fa-check hidden group-data-[state=done]:inline"></i></span><span class="text-xs text-ink-faint group-data-[state=now]:text-ink group-data-[state=now]:font-semibold">${t}</span></li>`).join('')}</ol>
  </div>
  <div class="mt-6 min-h-[188px]">
    <div data-wz-panel="1" class="space-y-4">
      ${[['wz-name', '姓名', 'text', 'name', '王小明', '請輸入姓名'], ['wz-email', '電子郵件', 'email', 'email', 'you@company.com', '請輸入有效的電子郵件']].map(([id, l, t, n, ph, err]) => `<div data-wz-field class="group"><label for="${id}" class="block mb-1.5 text-sm font-medium text-ink">${l} <span class="text-rose-500">*</span></label><input id="${id}" name="${n}" type="${t}" required placeholder="${ph}" oninput="this.closest('[data-wz-field]').removeAttribute('data-err');this.setAttribute('aria-invalid','false')" class="${field} group-data-[err]:border-rose-500 group-data-[err]:focus:ring-rose-500/15"><p role="alert" class="hidden group-data-[err]:block mt-1.5 text-xs text-rose-600 dark:text-rose-400">${err}</p></div>`).join('\n      ')}
    </div>
    <div data-wz-panel="2" class="hidden space-y-2.5">
      ${[['入門版', '個人使用，3 個專案', 'NT$ 0', false], ['專業版', '小型團隊，無限專案', 'NT$ 720', true], ['企業版', 'SSO 與進階權限', '洽詢', false]].map(([n, d, p, on]) => `<label class="flex items-center gap-3 p-3.5 rounded-xl border border-line cursor-pointer has-[:checked]:border-brand-500 has-[:checked]:ring-1 has-[:checked]:ring-brand-500 has-[:checked]:bg-brand-500/[.04] transition"><input type="radio" name="plan" value="${n}" ${on ? 'checked' : ''} class="appearance-none shrink-0 w-[18px] h-[18px] rounded-full border-[1.5px] border-line checked:border-brand-600 checked:border-[5px] transition-all"><span class="flex-1"><span class="block text-sm font-semibold text-ink">${n}</span><span class="block text-xs text-ink-faint">${d}</span></span><span class="text-sm font-semibold text-ink">${p}</span></label>`).join('\n      ')}
    </div>
    <div data-wz-panel="3" class="hidden">
      <p class="text-sm text-ink-soft">請確認以下資料：</p>
      <dl class="mt-3 rounded-xl border border-line divide-y divide-line text-sm">${[['name', '姓名'], ['email', '電子郵件'], ['plan', '方案']].map(([k, l]) => `<div class="flex justify-between px-4 h-11 items-center"><dt class="text-ink-faint">${l}</dt><dd data-wz-sum="${k}" class="font-medium text-ink"></dd></div>`).join('')}</dl>
    </div>
    <div data-wz-panel="4" class="hidden py-6 text-center" aria-live="polite">
      <span class="mx-auto w-12 h-12 rounded-full bg-emerald-500 text-white grid place-items-center text-lg"><i class="fa-solid fa-check"></i></span>
      <p class="mt-4 font-semibold text-ink">申請已送出</p><p class="mt-1 text-sm text-ink-soft">我們會在一個工作天內與你聯繫。</p>
      <button type="button" onclick="UIK.wzReset(this)" class="mt-5 h-9 px-4 rounded-[10px] border border-line text-sm font-medium text-ink hover:bg-subtle">重新開始</button>
    </div>
  </div>
  <div data-wz-nav class="mt-6 flex justify-between">
    <button type="button" data-wz-back onclick="UIK.wzGo(this,-1)" class="invisible h-10 px-4 rounded-[10px] text-sm font-medium text-ink-soft hover:bg-subtle"><i class="fa-solid fa-arrow-left mr-1.5 text-xs"></i>上一步</button>
    <button type="button" onclick="UIK.wzGo(this,1)" class="h-10 px-5 rounded-[10px] bg-ink text-canvas text-sm font-medium hover:opacity-85"><span data-wz-label>下一步</span><i class="fa-solid fa-arrow-right ml-1.5 text-xs"></i></button>
  </div>
</div>`,
      },
      {
        name: '行內編輯欄位',
        en: 'Inline Edit Fields',
        tags: ['行內編輯', '設定頁'],
        spec: [
          '帳號設定清單：每列左側為欄位名稱，中間為目前的值，右側為 fa-pen「編輯」按鈕；點擊後該列切換為編輯狀態（輸入框或下拉選單、fa-check 儲存與 fa-xmark 取消按鈕），並自動聚焦、全選原本的內容。',
          '鍵盤：Enter 儲存、Esc 取消並還原；必填欄位為空或電子郵件格式錯誤時不儲存，輸入框轉 rose 邊框並保留在編輯狀態。',
          '儲存成功後回到顯示狀態，值旁邊短暫出現 emerald「已儲存」提示約 1.5 秒，焦點回到該列的編輯按鈕，方便鍵盤使用者繼續操作。',
        ],
        html: `<div class="w-[440px] max-w-full rounded-2xl border border-line bg-surface shadow-sm divide-y divide-line">
${[['顯示名稱', 'text', '林雨晴', 'required'], ['電子郵件', 'email', 'yuching@studio.tw', 'required'], ['時區', 'select', '(GMT+08:00) 台北', '']].map(([label, type, val, req]) => `  <div data-ie class="group grid grid-cols-[88px_1fr_auto] items-center gap-3 px-4 min-h-[60px] py-2">
    <span class="text-sm text-ink-faint">${label}</span>
    <div class="min-w-0">
      <p class="group-data-[editing]:hidden flex items-center gap-2 text-sm text-ink truncate"><span data-ie-value class="truncate">${val}</span><span class="hidden group-data-[saved]:inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 animate-fade-up"><i class="fa-solid fa-circle-check"></i>已儲存</span></p>
      ${type === 'select'
        ? `<select data-ie-input aria-label="${label}" onkeydown="UIK.ieKey(event,this)" class="hidden group-data-[editing]:block w-full h-9 px-2.5 rounded-lg border border-brand-500 ring-4 ring-brand-500/15 bg-surface text-sm text-ink focus:outline-none">${['(GMT+08:00) 台北', '(GMT+09:00) 東京', '(GMT+00:00) 倫敦', '(GMT-05:00) 紐約'].map((o) => `<option>${o}</option>`).join('')}</select>`
        : `<input data-ie-input type="${type}" ${req} aria-label="${label}" onkeydown="UIK.ieKey(event,this)" class="hidden group-data-[editing]:block w-full h-9 px-2.5 rounded-lg border border-brand-500 ring-4 ring-brand-500/15 bg-surface text-sm text-ink focus:outline-none aria-[invalid=true]:border-rose-500 aria-[invalid=true]:ring-rose-500/15">`}
    </div>
    <div class="flex gap-1">
      <button type="button" data-ie-trigger onclick="UIK.ieEdit(this)" aria-label="編輯${label}" class="group-data-[editing]:hidden h-8 px-2.5 rounded-lg text-xs font-medium text-ink-soft hover:text-ink hover:bg-subtle"><i class="fa-solid fa-pen mr-1 text-[10px]"></i>編輯</button>
      <button type="button" onclick="UIK.ieSave(this)" aria-label="儲存" class="hidden group-data-[editing]:grid w-8 h-8 rounded-lg place-items-center bg-ink text-canvas"><i class="fa-solid fa-check text-xs"></i></button>
      <button type="button" onclick="UIK.ieCancel(this)" aria-label="取消" class="hidden group-data-[editing]:grid w-8 h-8 rounded-lg place-items-center border border-line text-ink-soft hover:bg-subtle"><i class="fa-solid fa-xmark text-xs"></i></button>
    </div>
  </div>`).join('\n')}
</div>`,
      },
      {
        name: '日期時間選擇器（月曆）',
        en: 'Date & Time Picker (24h)',
        tags: ['日期時間', '24 小時制'],
        spec: [
          '外觀像輸入框的觸發按鈕，顯示「2026/12/18（五）14:30」格式（24 小時制），右側有清除按鈕；點擊展開浮層，左邊是月曆，右邊是「時」（00–23）與「分」（每 5 分鐘一格）兩個可捲動欄位，開啟時自動捲到目前選取的時、分。',
          '在浮層中的選擇是草稿，底部即時預覽組合結果，按「確定」才套用、按「取消」或 Esc 放棄；「現在」按鈕會跳到下一個 5 分鐘整點。',
          '不能選擇過去的時間：過去的日期停用，選到今天時早於現在的時、分也會停用；若切換日期後時間變成過去，會自動調整到最近可選的時間。觸發按鈕使用 aria-haspopup="dialog"，關閉後焦點回到觸發按鈕。',
        ],
        html: `<div data-dt data-no-past data-step="5" data-placeholder="選擇日期與時間" class="w-[340px] max-w-full h-[460px]">
  <p class="mb-1.5 text-sm font-medium text-ink">會議開始時間</p>
  <div class="relative">
    <button type="button" data-dt-trigger onclick="UIK.dtOpen(this)" aria-haspopup="dialog" aria-expanded="false" class="w-full h-10 pl-9 pr-10 rounded-[10px] border border-line bg-surface text-left text-sm tabular-nums shadow-sm focus:outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 aria-expanded:border-brand-500 aria-expanded:ring-4 aria-expanded:ring-brand-500/15 transition"><i class="fa-regular fa-clock absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"></i><span data-dt-display class="text-ink-faint">選擇日期與時間</span></button>
    <button type="button" data-dt-clear onclick="UIK.dtClear(this)" aria-label="清除日期時間" class="hidden absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 grid place-items-center text-ink-faint hover:text-ink"><i class="fa-solid fa-circle-xmark text-xs"></i></button>
    <input type="hidden" name="start_at">
    <div data-menu role="dialog" aria-label="選擇日期與時間" class="hidden absolute left-0 top-full mt-1.5 z-20 w-[340px] max-w-[calc(100vw-48px)] rounded-2xl border border-line bg-surface shadow-lift animate-fade-up">
      <div class="flex">
        <div class="flex-1 p-3">
          <div class="flex items-center justify-between mb-1.5"><button type="button" data-dt-prev onclick="UIK.dtNav(this,-1)" aria-label="上一個月" class="w-7 h-7 rounded-lg grid place-items-center text-ink-soft hover:bg-subtle disabled:opacity-30 disabled:pointer-events-none"><i class="fa-solid fa-chevron-left text-[10px]"></i></button><span data-dt-title class="text-[13px] font-semibold text-ink" aria-live="polite"></span><button type="button" onclick="UIK.dtNav(this,1)" aria-label="下一個月" class="w-7 h-7 rounded-lg grid place-items-center text-ink-soft hover:bg-subtle"><i class="fa-solid fa-chevron-right text-[10px]"></i></button></div>
          <div class="grid grid-cols-7 text-center text-[10px] text-ink-faint">${'日一二三四五六'.split('').map((d) => `<span class="h-6 leading-6">${d}</span>`).join('')}</div>
          <div data-dt-grid class="grid grid-cols-7 gap-y-0.5"></div>
        </div>
        <div class="w-[104px] border-l border-line flex flex-col">
          <div class="grid grid-cols-2 text-center text-[10px] font-semibold text-ink-faint border-b border-line"><span class="h-8 leading-8">時</span><span class="h-8 leading-8">分</span></div>
          <div class="grid grid-cols-2 flex-1 min-h-0">
            <div data-dt-hours role="listbox" aria-label="時" class="h-[232px] overflow-y-auto p-1 thin-scroll"></div>
            <div data-dt-mins role="listbox" aria-label="分" class="h-[232px] overflow-y-auto p-1 border-l border-line thin-scroll"></div>
          </div>
        </div>
      </div>
      <div class="flex items-center gap-2 px-3 h-12 border-t border-line">
        <button type="button" onclick="UIK.dtNow(this)" class="h-7 px-2.5 rounded-md bg-subtle text-xs font-medium text-ink-soft hover:text-ink">現在</button>
        <span data-dt-preview class="flex-1 text-xs font-medium text-ink tabular-nums truncate" aria-live="polite"></span>
        <button type="button" onclick="UIK.dtClose(this.closest('[data-dt]'))" class="h-8 px-3 rounded-lg text-xs font-medium text-ink-soft hover:bg-subtle">取消</button>
        <button type="button" onclick="UIK.dtApply(this)" class="h-8 px-3.5 rounded-lg bg-ink text-canvas text-xs font-medium">確定</button>
      </div>
    </div>
  </div>
</div>`,
      },
      {
        name: '分段式日期時間輸入',
        en: 'Segmented Date-time Input',
        tags: ['日期時間', '鍵盤輸入'],
        spec: [
          '適合大量鍵盤輸入的欄位：一個外框內分成「年 / 月 / 日」與「時 : 分」五個小輸入格（24 小時制），只接受數字，填滿一格自動跳到下一格；輸入「3」這種不可能再接一位數的月份會自動補成「03」並跳格（日 4–9、時 3–9、分 6–9 同理）。',
          '鍵盤：上下方向鍵增減目前格的數值並循環（日依該月天數決定上限，切換年月時會自動修正日）、左右方向鍵在格子之間移動、格子為空時按 Backspace 回到上一格；失焦時自動補 0 並限制在合法範圍。',
          '五格都填完後，下方顯示完整日期、星期與相對時間（例如「2026 年 12 月 18 日 星期五 14:30 · 5 天後」），不存在的日期（例如 2 月 30 日）顯示錯誤；另有「今天 09:00、明天 14:00、下週一 10:00」快捷按鈕與清除按鈕。',
        ],
        html: `<div data-seg class="group w-[360px] max-w-full">
  <p class="mb-1.5 text-sm font-medium text-ink">截止時間</p>
  <div class="flex items-center gap-1 h-11 pl-3 pr-1.5 rounded-[10px] border border-line bg-surface shadow-sm focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15 group-data-[state=err]:border-rose-500 group-data-[state=err]:focus-within:ring-rose-500/15 transition font-mono tabular-nums text-sm">
    <i class="fa-regular fa-calendar text-ink-faint mr-1.5"></i>
    ${[['y', 'YYYY', '年', 'w-11'], ['M', 'MM', '月', 'w-7'], ['d', 'DD', '日', 'w-7']].map(([p, ph, l, w], i) => `${i ? '<span class="text-ink-faint">/</span>' : ''}<input data-seg-part="${p}" inputmode="numeric" placeholder="${ph}" aria-label="${l}" oninput="UIK.segInput(this)" onkeydown="UIK.segKey(event,this)" onblur="UIK.segBlur(this)" onfocus="this.select()" class="${w} h-7 rounded text-center bg-transparent text-ink placeholder:text-ink-faint/70 focus:outline-none focus:bg-brand-500/10">`).join('')}
    <i class="fa-regular fa-clock text-ink-faint ml-2.5 mr-1.5"></i>
    ${[['h', 'HH', '時'], ['m', 'mm', '分']].map(([p, ph, l], i) => `${i ? '<span class="text-ink-faint">:</span>' : ''}<input data-seg-part="${p}" inputmode="numeric" placeholder="${ph}" aria-label="${l}（24 小時制）" oninput="UIK.segInput(this)" onkeydown="UIK.segKey(event,this)" onblur="UIK.segBlur(this)" onfocus="this.select()" class="w-7 h-7 rounded text-center bg-transparent text-ink placeholder:text-ink-faint/70 focus:outline-none focus:bg-brand-500/10">`).join('')}
    <button type="button" onclick="UIK.segClear(this)" aria-label="清除" class="ml-auto w-7 h-7 rounded-md grid place-items-center text-ink-faint hover:text-ink hover:bg-subtle"><i class="fa-solid fa-xmark text-xs"></i></button>
  </div>
  <input type="hidden" name="due_at">
  <p data-seg-out aria-live="polite" class="mt-1.5 min-h-[18px] text-xs text-ink-faint group-data-[state=ok]:text-emerald-600 dark:group-data-[state=ok]:text-emerald-400 group-data-[state=err]:text-rose-600 dark:group-data-[state=err]:text-rose-400"></p>
  <div class="mt-2 flex flex-wrap gap-1.5 text-xs font-medium">${[[0, '09:00', '今天 09:00'], [1, '14:00', '明天 14:00']].map(([o, t, l]) => `<button type="button" onclick="UIK.segSet(this,${o},'${t}')" class="h-7 px-2.5 rounded-full bg-subtle text-ink-soft hover:text-ink">${l}</button>`).join('')}<button type="button" onclick="UIK.segSet(this,((8-new Date().getDay())%7)||7,'10:00')" class="h-7 px-2.5 rounded-full bg-subtle text-ink-soft hover:text-ink">下週一 10:00</button></div>
  <p class="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-ink-faint">${kbd('<i class="fa-solid fa-arrow-up text-[8px]"></i>')}${kbd('<i class="fa-solid fa-arrow-down text-[8px]"></i>')}調整數值 ${kbd('<i class="fa-solid fa-arrow-left text-[8px]"></i>')}${kbd('<i class="fa-solid fa-arrow-right text-[8px]"></i>')}切換欄位</p>
</div>`,
      },
      {
        name: '封面圖上傳（可貼上）',
        en: 'Paste-to-upload Cover Image',
        tags: ['圖片上傳', 'Ctrl+V'],
        spec: [
          '單張封面圖上傳區：可點擊選擇、拖放，或直接按 Ctrl+V（Mac 為 Cmd+V）貼上剪貼簿中的截圖或複製的圖片；滑鼠移到區塊上或用 Tab 聚焦區塊後貼上都會生效，聚焦時外框出現主色光暈與「按 Ctrl+V 貼上」提示。',
          '上傳後顯示 16:9 預覽圖（object-cover），下方顯示檔名、實際像素尺寸與檔案大小（例如「1920 × 1080 px · 245.3 KB」），右上角有「更換」與「移除」按鈕；建議尺寸文字在空狀態時顯示。',
          '只接受 PNG、JPG、GIF、WebP 且不超過 5 MB，不符合時顯示紅色錯誤訊息（3.5 秒後自動消失）；剪貼簿裡沒有圖片時提示「請先複製或截圖」。使用 URL.createObjectURL 預覽並在更換或移除時釋放。',
        ],
        html: `<div data-paste data-max-mb="5" tabindex="0" aria-label="封面圖片上傳區，可按 Ctrl+V 貼上圖片" class="group w-[400px] max-w-full rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20">
  <p class="mb-1.5 text-sm font-medium text-ink">專案封面</p>
  <label ondragover="UIK.imgDrag(event,this,true)" ondragenter="UIK.imgDrag(event,this,true)" ondragleave="UIK.imgDrag(event,this,false)" ondrop="UIK.imgDrop(event,this)" class="group-data-[has]:hidden flex flex-col items-center justify-center gap-2 aspect-video rounded-2xl border-2 border-dashed border-line bg-surface text-center cursor-pointer hover:border-brand-400 group-focus:border-brand-500 data-[drag]:border-brand-500 data-[drag]:bg-brand-500/[.06] transition">
    <span class="w-11 h-11 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 grid place-items-center text-lg"><i class="fa-regular fa-image"></i></span>
    <span class="text-sm text-ink"><span class="font-semibold text-brand-600 dark:text-brand-400">點擊上傳</span>、拖曳圖片，或直接貼上</span>
    <span class="flex items-center gap-1 text-xs text-ink-faint">${kbd('Ctrl')}+${kbd('V')}<span class="ml-1">貼上截圖 · 建議 1920 × 1080 · 5 MB 內</span></span>
    <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" onchange="UIK.imgPick(this)" class="sr-only">
  </label>
  <div class="hidden group-data-[has]:block">
    <div class="relative aspect-video rounded-2xl overflow-hidden border border-line bg-subtle">
      <img data-img-preview alt="" class="w-full h-full object-cover">
      <div class="absolute right-2 top-2 flex gap-1.5">
        <label class="h-8 px-3 rounded-lg bg-white/90 text-zinc-900 text-xs font-medium grid place-items-center cursor-pointer shadow-sm hover:bg-white"><span><i class="fa-solid fa-arrows-rotate mr-1"></i>更換</span><input type="file" accept="image/png,image/jpeg,image/gif,image/webp" onchange="UIK.imgPick(this)" class="sr-only"></label>
        <button type="button" onclick="UIK.imgRemove(this)" aria-label="移除圖片" class="w-8 h-8 rounded-lg bg-white/90 text-rose-600 grid place-items-center shadow-sm hover:bg-white"><i class="fa-solid fa-trash-can text-xs"></i></button>
      </div>
    </div>
    <p class="mt-2 flex items-center gap-2 text-xs"><i class="fa-solid fa-circle-check text-emerald-500"></i><span data-img-name class="font-medium text-ink truncate"></span><span data-img-meta class="ml-auto shrink-0 text-ink-faint tabular-nums"></span></p>
  </div>
  <p data-img-err role="alert" class="hidden mt-2 text-xs text-rose-600 dark:text-rose-400"></p>
  <p class="mt-2 text-[11px] text-ink-faint group-focus:text-brand-600 dark:group-focus:text-brand-400"><i class="fa-solid fa-keyboard mr-1"></i>滑鼠移到此區或按 Tab 選取後，即可按 Ctrl+V 貼上</p>
</div>`,
      },
      {
        name: '多圖貼上縮圖牆',
        en: 'Multi-image Paste Gallery',
        tags: ['圖片上傳', '多張'],
        spec: [
          '可一次貼上、拖放或選擇多張圖片的縮圖網格（每列 4 張、正方形縮圖），最後一格為虛線「+ 新增」格，數量達上限（6 張）時隱藏；超過上限的圖片會被略過並提示略過張數。',
          '第一張自動標示「封面」徽章；滑鼠移到縮圖上（或鍵盤聚焦到縮圖內的按鈕）時，底部漸層浮出「設為封面」與刪除按鈕，設為封面會把該張移到第一格。',
          '標題列顯示「N / 6 張」，空狀態時顯示說明與 Ctrl+V 快捷鍵提示；同樣只接受圖片格式與 5 MB 以內的檔案，錯誤訊息以 role="alert" 宣告。',
        ],
        html: `<div data-paste data-multi data-max="6" data-max-mb="5" tabindex="0" aria-label="商品圖片，可按 Ctrl+V 貼上多張圖片" class="group w-[400px] max-w-full p-4 rounded-2xl border border-line bg-surface shadow-sm focus:outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15">
  <div class="flex items-center justify-between"><p class="text-sm font-semibold text-ink">商品圖片</p><span class="text-xs text-ink-faint"><span data-imgs-count class="font-semibold text-ink tabular-nums">0</span> / 6 張</span></div>
  <div data-imgs-grid ondragover="UIK.imgDrag(event,this,true)" ondragenter="UIK.imgDrag(event,this,true)" ondragleave="UIK.imgDrag(event,this,false)" ondrop="UIK.imgDrop(event,this)" class="mt-3 grid grid-cols-4 gap-2 rounded-xl data-[drag]:ring-2 data-[drag]:ring-brand-500 data-[drag]:ring-offset-4 data-[drag]:ring-offset-surface transition">
    <label data-imgs-add class="aspect-square rounded-xl border-2 border-dashed border-line grid place-items-center text-center cursor-pointer text-ink-faint hover:border-brand-400 hover:text-brand-600 transition group-data-[has]:col-span-1 col-span-4 group-data-[has]:aspect-square aspect-auto py-6 group-data-[has]:py-0"><span><i class="fa-solid fa-plus text-base"></i><span class="block mt-1 text-[11px] group-data-[has]:hidden">點擊、拖放或按 Ctrl+V 貼上圖片</span><span class="hidden group-data-[has]:block mt-0.5 text-[10px]">新增</span></span><input type="file" multiple accept="image/png,image/jpeg,image/gif,image/webp" onchange="UIK.imgPick(this)" class="sr-only"></label>
  </div>
  <p data-img-err role="alert" class="hidden mt-2 text-xs text-rose-600 dark:text-rose-400"></p>
  <p class="mt-3 flex items-center gap-1 text-[11px] text-ink-faint">${kbd('Ctrl')}+${kbd('V')}<span class="ml-1">可一次貼上多張 · 第一張為封面</span></p>
</div>`,
      },
      {
        name: '專案完成度編輯卡',
        en: 'Project Progress Editor',
        tags: ['進度', '完成率'],
        spec: [
          '專案卡片左側為 SVG 圓環顯示完成百分比（中央大字數字），右側為專案名稱、狀態徽章與最後更新時間；顏色依進度自動切換：0–29% rose「起步中」、30–69% amber「進行中」、70–99% 主色「即將完成」、100% emerald「已完成」，圓環、滑桿填色與徽章同步變色。',
          '下方提供三種調整方式並互相同步：可拖曳的滑桿（原生 range，鍵盤方向鍵也能調整）、數字輸入框（超出 0–100 自動修正）與 −5 / +5 步進按鈕，以及 0、25、50、75、100% 快捷按鈕（目前值對應的快捷鍵呈選取狀態）。',
          '有變更時才啟用「儲存」與「取消變更」按鈕，取消會還原到上次儲存的值；儲存後更新「今天 HH:mm 由你更新」並短暫顯示「已儲存」。',
        ],
        html: `<div data-pg data-value="62" class="group w-[420px] max-w-full p-5 rounded-2xl border border-line bg-surface shadow-sm" style="--pc:#f59e0b;--p:62%">
  <div class="flex items-center gap-5">
    <div class="relative w-24 h-24 shrink-0">
      <svg viewBox="0 0 100 100" class="w-full h-full -rotate-90" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="rgb(var(--subtle))" stroke-width="9"/><circle data-pg-ring cx="50" cy="50" r="42" fill="none" stroke="#f59e0b" stroke-width="9" stroke-linecap="round" stroke-dasharray="0 264" class="transition-all duration-300"/></svg>
      <span class="absolute inset-0 grid place-items-center"><span class="text-2xl font-bold text-ink tabular-nums"><span data-pg-num>62</span><span class="text-sm text-ink-faint">%</span></span></span>
    </div>
    <div class="min-w-0">
      <p class="font-semibold text-ink">官網改版 2026</p>
      <span data-pg-status class="mt-1 inline-block px-2 py-0.5 rounded-full text-[11px] font-medium data-[tone=rose]:bg-rose-500/10 data-[tone=rose]:text-rose-700 dark:data-[tone=rose]:text-rose-400 data-[tone=amber]:bg-amber-500/10 data-[tone=amber]:text-amber-700 dark:data-[tone=amber]:text-amber-400 data-[tone=brand]:bg-brand-500/10 data-[tone=brand]:text-brand-700 dark:data-[tone=brand]:text-brand-300 data-[tone=emerald]:bg-emerald-500/10 data-[tone=emerald]:text-emerald-700 dark:data-[tone=emerald]:text-emerald-400">進行中</span>
      <p class="mt-1.5 text-[11px] text-ink-faint"><i class="fa-regular fa-clock mr-1"></i><span data-pg-updated>3 天前由王雅琪更新</span><span class="hidden group-data-[just-saved]:inline ml-2 text-emerald-600 dark:text-emerald-400 font-medium"><i class="fa-solid fa-circle-check mr-0.5"></i>已儲存</span></p>
    </div>
  </div>
  <label for="pg-range" class="sr-only">完成度</label>
  <input id="pg-range" data-pg-range type="range" min="0" max="100" value="62" oninput="UIK.pgSet(this.closest('[data-pg]'),this.value,'range')" class="mt-5 w-full h-2 rounded-full appearance-none cursor-pointer bg-[linear-gradient(to_right,var(--pc)_var(--p),rgb(var(--line))_var(--p))] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-[color:var(--pc)] [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-[color:var(--pc)]">
  <div class="mt-3 flex items-center gap-2">
    <div class="flex items-center h-9 rounded-lg border border-line bg-surface focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15">
      <button type="button" onclick="UIK.pgStep(this,-5)" aria-label="減少 5%" class="w-8 h-full grid place-items-center text-ink-faint hover:text-ink"><i class="fa-solid fa-minus text-[10px]"></i></button>
      <input data-pg-input type="number" min="0" max="100" value="62" aria-label="完成度百分比" oninput="if(this.value!=='')UIK.pgSet(this.closest('[data-pg]'),this.value,'input')" onblur="UIK.pgSet(this.closest('[data-pg]'),this.value)" class="w-10 bg-transparent text-center text-sm font-semibold text-ink tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"><span class="text-xs text-ink-faint pr-1">%</span>
      <button type="button" onclick="UIK.pgStep(this,5)" aria-label="增加 5%" class="w-8 h-full grid place-items-center text-ink-faint hover:text-ink"><i class="fa-solid fa-plus text-[10px]"></i></button>
    </div>
    <div class="flex gap-1 ml-auto">${[0, 25, 50, 75, 100].map((v) => `<button type="button" data-pg-quick="${v}" onclick="UIK.pgSet(this.closest('[data-pg]'),${v})" class="h-8 px-2 rounded-md text-[11px] font-medium tabular-nums bg-subtle text-ink-soft hover:text-ink aria-pressed:bg-ink aria-pressed:text-canvas">${v}%</button>`).join('')}</div>
  </div>
  <div class="mt-4 pt-4 border-t border-line flex justify-end gap-2">
    <button type="button" data-pg-reset onclick="UIK.pgReset(this)" disabled class="h-9 px-3.5 rounded-[10px] text-sm font-medium text-ink-soft hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none">取消變更</button>
    <button type="button" data-pg-save onclick="UIK.pgSave(this)" disabled class="h-9 px-4 rounded-[10px] bg-ink text-canvas text-sm font-medium hover:opacity-85 disabled:opacity-40 disabled:pointer-events-none">儲存</button>
  </div>
</div>`,
      },
      {
        name: '專案進度行內編輯',
        en: 'Inline Progress Editing List',
        tags: ['進度', '行內編輯'],
        wide: true,
        spec: [
          '專案列表的每一列顯示專案名稱、負責人頭像、進度條與百分比；點擊百分比（或其旁邊的 fa-pen）即可在原位編輯：出現數字輸入框（帶 % 單位）與 −10 / +10 按鈕、儲存與取消按鈕，並自動聚焦全選。',
          '鍵盤：Enter 儲存、Esc 取消、上下方向鍵 ±1、按住 Shift 為 ±10；空白、非數字或超出 0–100 時不儲存並將輸入框標示為錯誤。進度條顏色依數值自動切換（rose / amber / 主色 / emerald），寬度變化帶動畫。',
          '列表頂部摘要「整體平均完成率」與「已完成 N 個專案」，任一列儲存後即時重新計算；儲存成功的列短暫顯示「已更新」，焦點回到該列的編輯按鈕。',
        ],
        html: `<div data-pgi-list class="w-full max-w-2xl rounded-2xl border border-line bg-surface shadow-sm overflow-hidden">
  <div class="flex flex-wrap items-center gap-4 px-5 py-4 border-b border-line">
    <div class="flex-1 min-w-[160px]"><p class="text-xs text-ink-faint">整體平均完成率</p><div class="mt-1 flex items-center gap-3"><span data-pgi-avg class="text-2xl font-bold text-ink tabular-nums">0%</span><div class="flex-1 h-1.5 rounded-full bg-subtle overflow-hidden"><div data-pgi-avgbar class="h-full rounded-full bg-brand-600 transition-all duration-500" style="width:0%"></div></div></div></div>
    <p class="text-xs text-ink-faint">已完成 <span data-pgi-done class="font-semibold text-ink tabular-nums">0</span> / 4 個專案</p>
  </div>
  <div class="divide-y divide-line">
${[['官網改版 2026', '王', 'bg-sky-500', 62], ['行動 App 2.0', '陳', 'bg-amber-500', 100], ['客服系統導入', '林', 'bg-pink-500', 18], ['資料倉儲遷移', '黃', 'bg-emerald-500', 84]].map(([n, a, c, v]) => `    <div data-pgi data-value="${v}" class="group grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,1.2fr)_32px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-5 py-3.5">
      <p class="text-sm font-medium text-ink truncate">${n}</p>
      <span class="hidden sm:grid w-7 h-7 rounded-full ${c} text-white place-items-center text-[11px] font-semibold">${a}</span>
      <div class="col-span-2 sm:col-span-1 row-start-2 sm:row-start-auto h-2 rounded-full bg-subtle overflow-hidden"><div data-pgi-bar class="h-full rounded-full transition-all duration-500" style="width:${v}%"></div></div>
      <div class="flex items-center justify-end gap-1 min-w-[132px]">
        <button type="button" data-pgi-trigger onclick="UIK.pgiEdit(this)" aria-label="編輯 ${n} 的完成度" class="group-data-[editing]:hidden inline-flex items-center gap-1.5 h-8 px-2 rounded-lg hover:bg-subtle"><span data-pgi-num class="text-sm font-semibold tabular-nums text-ink group-data-[tone=emerald]:text-emerald-600 dark:group-data-[tone=emerald]:text-emerald-400">${v}%</span><i class="fa-solid fa-pen text-[10px] text-ink-faint"></i></button>
        <span class="hidden group-data-[saved]:inline-flex group-data-[editing]:!hidden text-[11px] text-emerald-600 dark:text-emerald-400 animate-fade-up"><i class="fa-solid fa-circle-check mr-0.5"></i>已更新</span>
        <div class="hidden group-data-[editing]:flex items-center gap-1">
          <button type="button" onclick="UIK.pgiStep(this,-10)" aria-label="減少 10%" class="w-7 h-8 rounded-md text-[10px] font-semibold text-ink-faint hover:bg-subtle hover:text-ink">-10</button>
          <span class="flex items-center h-8 px-2 rounded-lg border border-brand-500 ring-4 ring-brand-500/15 has-[[aria-invalid=true]]:border-rose-500 has-[[aria-invalid=true]]:ring-rose-500/15"><input data-pgi-input type="text" inputmode="numeric" aria-label="${n} 完成度（0 到 100）" onkeydown="UIK.pgiKey(event,this)" class="w-8 bg-transparent text-right text-sm font-semibold text-ink tabular-nums focus:outline-none"><span class="text-xs text-ink-faint">%</span></span>
          <button type="button" onclick="UIK.pgiStep(this,10)" aria-label="增加 10%" class="w-7 h-8 rounded-md text-[10px] font-semibold text-ink-faint hover:bg-subtle hover:text-ink">+10</button>
          <button type="button" onclick="UIK.pgiSave(this)" aria-label="儲存" class="w-8 h-8 rounded-lg bg-ink text-canvas grid place-items-center"><i class="fa-solid fa-check text-xs"></i></button>
          <button type="button" onclick="UIK.pgiCancel(this)" aria-label="取消" class="w-8 h-8 rounded-lg border border-line text-ink-soft grid place-items-center hover:bg-subtle"><i class="fa-solid fa-xmark text-xs"></i></button>
        </div>
      </div>
    </div>`).join('\n')}
  </div>
  <p class="flex flex-wrap items-center gap-1.5 px-5 py-2.5 border-t border-line bg-subtle/40 text-[11px] text-ink-faint">點擊百分比編輯 · ${kbd('Enter')}儲存 ${kbd('Esc')}取消 ${kbd('Shift')}+${kbd('<i class="fa-solid fa-arrow-up text-[8px]"></i>')}一次調整 10%</p>
</div>`,
      },
      {
        name: '按鈕式單選下拉（含搜尋）',
        en: 'Searchable Single Select',
        tags: ['單選', '搜尋'],
        spec: [
          '外觀像一般 select 的觸發按鈕，選取後顯示該選項的彩色圖示與名稱；點擊或按方向鍵 / Enter / 空白鍵展開面板，面板頂部的搜尋框自動取得焦點，並自動捲到目前選取的項目。',
          '選項依群組（一般部門、技術部門）分類，每個選項有圓角圖示、名稱、右側成員數與已選取的 fa-check；輸入時即時過濾（中文名稱與英文關鍵字都能搜尋），符合字詞以主色粗體標示，群組內沒有符合項目時整組隱藏，全部沒有時顯示「找不到符合的部門」。',
          '鍵盤：在搜尋框中按上下方向鍵移動高亮、Enter 選取、Esc 關閉並把焦點還給觸發按鈕、Tab 關閉面板。觸發按鈕使用 aria-haspopup="listbox"，搜尋框以 aria-activedescendant 指向目前高亮的選項，並寫入隱藏欄位的值。',
        ],
        html: `<div data-ss data-placeholder="選擇部門" class="relative w-80 h-[420px]">
  <p id="ss-dept-label" class="mb-1.5 text-sm font-medium text-ink">所屬部門</p>
  <div class="relative">
    <button type="button" data-ss-trigger onclick="UIK.ssOpen(this)" onkeydown="UIK.ssTrigKey(event,this)" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="ss-dept-label" class="relative w-full h-10 pl-3 pr-9 rounded-[10px] border border-line bg-surface text-left text-sm shadow-sm focus:outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 aria-expanded:border-brand-500 aria-expanded:ring-4 aria-expanded:ring-brand-500/15 transition">
      <span data-ss-display class="flex items-center gap-2 truncate text-ink-faint">選擇部門</span>
      <i class="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-ink-faint"></i>
    </button>
    <input type="hidden" name="department">
    <div data-menu class="hidden absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl border border-line bg-surface shadow-lift animate-fade-up">
      <div class="p-2 border-b border-line">${searchBox('data-ss-search role="combobox" aria-expanded="true" aria-controls="ss-dept-list" aria-autocomplete="list" autocomplete="off" oninput="UIK.ssFilter(this)" onkeydown="UIK.ssKey(event,this)"', '搜尋部門')}</div>
      <div id="ss-dept-list" role="listbox" aria-labelledby="ss-dept-label" class="max-h-60 overflow-y-auto p-1.5 thin-scroll">
${[['一般部門', [['sales', '業務部', 'sales', 'fa-handshake', 'bg-sky-500', 24], ['mkt', '行銷部', 'marketing', 'fa-bullhorn', 'bg-pink-500', 12], ['hr', '人力資源部', 'hr people', 'fa-users', 'bg-amber-500', 6], ['fin', '財務部', 'finance', 'fa-coins', 'bg-emerald-500', 8]]], ['技術部門', [['eng', '工程部', 'engineering dev', 'fa-code', 'bg-indigo-500', 38], ['design', '設計部', 'design ux', 'fa-pen-nib', 'bg-violet-500', 9], ['data', '資料部', 'data analytics', 'fa-chart-line', 'bg-teal-500', 7], ['it', '資訊部', 'it infra', 'fa-server', 'bg-zinc-600', 5]]]].map(([g, opts]) => `        <div data-ss-group role="group" aria-label="${g}"><p class="px-2.5 pt-2 pb-1 text-[11px] font-semibold text-ink-faint">${g}</p>
${opts.map(([v, n, k, ic, c, cnt]) => `          <div role="option" id="ss-${v}" data-ss-opt data-value="${v}" data-label="${n}" data-keywords="${k}" aria-selected="${v === 'eng' ? 'true' : 'false'}" onmousedown="event.preventDefault()" onclick="UIK.ssPick(this)" class="group flex items-center gap-2.5 h-10 px-2.5 rounded-lg cursor-pointer hover:bg-subtle data-[active]:bg-subtle"><span data-ss-show class="flex items-center gap-2.5 min-w-0"><span class="w-6 h-6 shrink-0 rounded-md ${c} text-white grid place-items-center text-[10px]"><i class="fa-solid ${ic}"></i></span><span data-ss-text class="text-sm text-ink truncate">${n}</span></span><span class="ml-auto text-[11px] text-ink-faint tabular-nums">${cnt} 人</span><i class="fa-solid fa-check w-3 text-xs text-brand-600 dark:text-brand-400 opacity-0 group-aria-selected:opacity-100"></i></div>`).join('\n')}
        </div>`).join('\n')}
        <p data-ss-empty class="hidden px-3 py-6 text-center text-sm text-ink-faint"><i class="fa-solid fa-magnifying-glass-minus block mb-2 text-base"></i>找不到符合的部門</p>
      </div>
    </div>
  </div>
</div>`,
      },
      {
        name: '遠端搜尋單選（指派成員）',
        en: 'Async Search Select',
        tags: ['單選', '非同步搜尋'],
        spec: [
          '用於從大量資料中挑選一位成員：觸發按鈕顯示已選成員的頭像、姓名與電子郵件（未選時為 fa-user-plus「指派負責人」），右側有清除按鈕；展開後搜尋框自動聚焦，尚未輸入時顯示「最近選擇」的成員。',
          '輸入後延遲約 0.45 秒才查詢（debounce，模擬呼叫 API），等待期間顯示三列頭像骨架屏並以 aria-live 宣告「搜尋中…」；結果依姓名、電子郵件或部門比對，符合文字以 amber 底色標示，並顯示「找到 N 位成員」；沒有結果時顯示「找不到「…」」與搜尋建議。',
          '鍵盤：上下方向鍵移動、Enter 選取、Esc 關閉並把焦點還給觸發按鈕；選取後該成員會被移到「最近選擇」的第一位（最多保留 3 位），並寫入隱藏欄位。',
        ],
        html: `<div data-rs data-recent="u2,u5,u7" data-placeholder="指派負責人" class="relative w-[360px] max-w-full h-[420px]">
  <p class="mb-1.5 text-sm font-medium text-ink">負責人</p>
  <div class="relative">
    <button type="button" data-rs-trigger onclick="UIK.rsOpen(this)" onkeydown="if(['ArrowDown','Enter',' '].includes(event.key)){event.preventDefault();UIK.rsOpen(this)}" aria-haspopup="listbox" aria-expanded="false" class="w-full h-11 pl-2.5 pr-10 rounded-[10px] border border-line bg-surface text-left text-sm shadow-sm focus:outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 aria-expanded:border-brand-500 aria-expanded:ring-4 aria-expanded:ring-brand-500/15 transition"><span data-rs-display class="flex items-center gap-2 min-w-0"></span></button>
    <button type="button" data-rs-clear onclick="UIK.rsClear(this)" aria-label="移除負責人" class="hidden absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 grid place-items-center text-ink-faint hover:text-ink"><i class="fa-solid fa-circle-xmark text-xs"></i></button>
    <input type="hidden" name="assignee">
    <div data-menu class="hidden absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl border border-line bg-surface shadow-lift animate-fade-up">
      <div class="p-2 border-b border-line">${searchBox('data-rs-search role="combobox" aria-expanded="true" aria-controls="rs-results" aria-autocomplete="list" autocomplete="off" oninput="UIK.rsInput(this)" onkeydown="UIK.rsKey(event,this)"', '輸入姓名、電子郵件或部門')}</div>
      <p data-rs-status class="sr-only" aria-live="polite"></p>
      <div data-rs-loading class="hidden p-2 space-y-1" aria-hidden="true">${'<div class="flex items-center gap-3 px-2.5 h-12 animate-pulse"><span class="w-8 h-8 rounded-full bg-subtle"></span><span class="flex-1 space-y-1.5"><span class="block h-2.5 w-1/2 rounded bg-subtle"></span><span class="block h-2 w-3/4 rounded bg-subtle"></span></span></div>'.repeat(3)}</div>
      <div data-rs-results id="rs-results" role="listbox" aria-label="搜尋結果" class="max-h-64 overflow-y-auto p-1.5 thin-scroll"></div>
    </div>
  </div>
  <div data-rs-src hidden>
${[['u1', '王雅琪', 'yaqi.wang@acme.tw', '產品部', 'bg-sky-500'], ['u2', '陳俊宏', 'junhong.chen@acme.tw', '工程部', 'bg-amber-500'], ['u3', '林佳穎', 'jiaying.lin@acme.tw', '設計部', 'bg-pink-500'], ['u4', '黃志偉', 'zhiwei.huang@acme.tw', '工程部', 'bg-emerald-500'], ['u5', '許承恩', 'chengen.hsu@acme.tw', '技術長室', 'bg-violet-500'], ['u6', '蔡宜庭', 'yiting.tsai@acme.tw', '設計部', 'bg-rose-500'], ['u7', '周品妤', 'pinyu.chou@acme.tw', '行銷部', 'bg-teal-500'], ['u8', '吳承恩', 'chengen.wu@acme.tw', '業務部', 'bg-indigo-500'], ['u9', '鄭雅文', 'yawen.cheng@acme.tw', '人力資源部', 'bg-orange-500'], ['u10', '劉志明', 'zhiming.liu@acme.tw', '財務部', 'bg-lime-600']].map(([v, n, e, d, c]) => `    <span data-rs-item data-value="${v}" data-name="${n}" data-email="${e}" data-dept="${d}" data-color="${c}"></span>`).join('\n')}
  </div>
  <p class="mt-2 text-[11px] text-ink-faint"><i class="fa-solid fa-circle-info mr-1"></i>示範以本機資料模擬 0.45 秒的 API 延遲</p>
</div>`,
      },
    ],
  });
})();
