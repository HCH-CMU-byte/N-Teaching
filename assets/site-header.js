/* ============================================================
   HCH Neurology Learning with AI 統一頁首（自動產生，請勿手動修改）
   - 來源範本：scripts/site-header.template.js
   - 產生程式：scripts/build_index.py（每次上傳頁面後由 GitHub Actions 自動重新產生）
   - 每個教學頁面只需要在 <body> 開頭放一行：
       <script src="assets/site-header.js"></script>
   功能：站台導覽列（與首頁一致、含下拉選單）、目前所在分類標示、
         捲動後出現的「回首頁」浮動按鈕。
   ============================================================ */
(function () {
  if (window.__ntHeader) return;
  window.__ntHeader = true;

  var DATA = {"cats":[{"key":"electro","nav":"神經傳導","items":[{"file":"ncs.html","title":"神經傳導檢查判讀"},{"file":"aep-vertigo_ep.html","title":"聽覺誘發電位與眩暈：中樞或周邊的判讀"}],"planned":[],"menu":false},{"key":"ultrasound","nav":"神經超音波","items":[{"file":"neuro-ultrasound.html","title":"神經超音波檢查"}],"planned":[],"menu":false},{"key":"headache","nav":"頭痛","items":[{"file":"migraine_headache.html","title":"偏頭痛治療近五年進展"},{"file":"head-neck-sensory-part1_headache.html","title":"頭頸部非頭痛之特殊感覺異常（上）：舌、頸、咽、喉"},{"file":"head-neck-sensory-part2_headache.html","title":"頭頸部非頭痛之特殊感覺異常（下）：臉、耳"}],"planned":[],"menu":false},{"key":"dementia","nav":"失智症","items":[{"file":"dementia.html","title":"失智症總覽"},{"file":"neuroDG-classification_dementia.html","title":"神經退化性疾病：分類與診斷標準新進展"},{"file":"DLB_clinical_guide.html","title":"路易氏體失智症（DLB）"},{"file":"dementia_reversible.html","title":"可治療的失智類疾病"},{"file":"dementia-imaging-evidence-review.html","title":"輔助失智症診斷的影像研究：實證回顧與檢查選擇"},{"file":"geriatric-nocturia-lut_dementia.html","title":"老人夜尿與頻尿：跨專科評估與處置"},{"file":"ad_integrated_care.html","title":"阿茲海默症整合照護與藥物治療"},{"file":"bpsd_management.html","title":"跨失智症類型精神行為症狀（BPSD）管理"},{"file":"bpsd-nonpharm_dementia.html","title":"BPSD 非藥物照護與照顧者減負"},{"file":"bpsd-refractory-tx_dementia.html","title":"BPSD 治療高原期：藥效不佳或副作用限制劑量時的下一步"},{"file":"anorexia_food_refusal.html","title":"食慾不振與拒食的鑑別與實證處置"},{"file":"ddx_bulbar dysfunction.html","title":"延髓三徵候的鑑別診斷"},{"file":"delirium-prognosis_dementia.html","title":"急性譫妄的預後評估、認知恢復指標與長期認知障礙"},{"file":"stress-delirium-dementia_dementia.html","title":"壓力事件、睡眠與經濟困境：會引發長者譫妄或失智嗎？"},{"file":"insomnia-nonbzd-pharmacotherapy_dementia.html","title":"慢性失眠的非苯二氮平類藥物：機轉、療效量化與合併治療的實證回顧"},{"file":"anti-amyloid-antithrombotic-aria_dementia.html","title":"抗類澱粉單株抗體與抗血栓藥物：ARIA-H 與出血風險"}],"planned":[],"menu":false},{"key":"epilepsy","nav":"癲癇","items":[{"file":"epilepsy_psychiatry.html","title":"癲癇與精神疾病"},{"file":"seizure_mimics.html","title":"像癲癇，不是癲癇"},{"file":"postictal-psychiatric-symptoms_epilepsy.html","title":"癲癇發作後的精神症狀：風險、評估與處理"},{"file":"antibiotic-seizures_epilepsy.html","title":"抗生素誘發的癲癇發作：風險、濃度、機轉與處理"},{"file":"epilepsy-asm-polytherapy-part1.html","title":"癲癇單藥與多藥治療（上）：預後證據"},{"file":"epilepsy-asm-polytherapy-part2.html","title":"癲癇單藥與多藥治療（中）：組合、機轉與安全"},{"file":"epilepsy-asm-polytherapy-part3.html","title":"癲癇單藥與多藥治療（下）：共病、特殊族群與台灣規定"}],"planned":[],"menu":false},{"key":"cerebrovascular","nav":"腦血管疾病","items":[{"file":"stroke_progression.html","title":"惡化型腦中風／早期神經惡化（END）"},{"file":"cvt-evidence-update_stroke.html","title":"腦靜脈竇血栓（CVT）實證更新"},{"file":"artery-stenting-complications_stroke.html","title":"顱內外動脈支架術後併發症：高灌流、術後中風與低血壓"},{"file":"stroke-hemorrhage-mri-ddx.html","title":"出血轉換、腦出血合併缺血與外傷性腦出血的 MRI 鑑別"},{"file":"tpa-cancer-risk_stroke.html","title":"癌症病人急性缺血性中風的靜脈血栓溶解：出血風險實證整理"},{"file":"hemodynamic-dizziness_stroke.html","title":"血流動力學相關頭暈與身體不適症狀：診斷與處理"}],"planned":[],"menu":false},{"key":"movement","nav":"動作障礙","items":[{"file":"movement_medication.html","title":"帕金森病用藥實證指南"},{"file":"uric-acid-nervous-system_PD.html","title":"尿酸與神經系統：從基礎機轉到臨床證據的實證回顧"},{"file":"parkinsonism-cognitive-decline_PD.html","title":"各類帕金森症候群認知功能退化之鑑別全覽"},{"file":"sleep-movements-neurodegeneration_PD.html","title":"睡眠中的不隨意運動與神經退化：入睡抽動、PLMD、RLS、RBD"},{"file":"adult-ataxia-diagnosis_PD.html","title":"成人發病步態異常與運動失調的早期診斷整合路徑（上）"},{"file":"adult-ataxia-oral-exam_PD.html","title":"成人發病步態異常與運動失調（下）：專科醫師口試速記"}],"planned":[],"menu":false},{"key":"neuromuscular","nav":"神經肌肉","items":[{"file":"myasthenic-crisis.html","title":"肌無力危象治療流程（2026 實證更新）"},{"file":"recurrent-bulbar-mg.html","title":"肌無力危象血漿置換後復發性延髓功能障礙之處置"},{"file":"sialorrhea-evaluation-management_nm.html","title":"口水分泌過多：評估、鑑別診斷與處理"},{"file":"dialysis-hand-neuropathy_nm.html","title":"洗腎患者的手部神經病變：有無瘻管的鑑別、檢查與處理"},{"file":"peripheral-neuropathy-treatment_nm.html","title":"周邊神經病變的各類治療：近十年實證回顧"},{"file":"neuropathy-drug-therapy_nm.html","title":"周邊神經病變的藥物治療：指引、劑量與德力靜"},{"file":"neuropathy-neuromodulation-intervention_nm.html","title":"周邊神經病變的神經調控與介入治療"},{"file":"neuropathy-etiology-specific_nm.html","title":"依病因的周邊神經病變治療"},{"file":"dialysis-intradialytic-hypotension_nm.html","title":"洗腎中低血壓（IDH）：從生理機轉到近十年證據"},{"file":"facial_palsy_noninfectious.html","title":"急性單側顏面神經麻痺之非感染性病因｜診斷與治療教學整理"},{"file":"dialysis-trace-metals_nm.html","title":"慢性洗腎患者的微量金屬異常：盛行率、機轉共識與神經學後果"}],"planned":[],"menu":false},{"key":"other","nav":"其他教材","items":[{"file":"LR_teaching.html","title":"臨床概似比推理教材"}],"planned":[],"menu":true}],"other":[{"file":"gbs-variants-review.html","title":"GBS 與其變異型：診斷治療回顧與更新"},{"file":"ncs_firebase_debug.html","title":"NCS / EMG AI Interpreter — HCH Neurology"}]};

  var script = document.currentScript;
  var src = (script && script.src) || '';
  var base = src ? src.replace(/assets\/site-header\.js[^]*$/, '') : '';
  var here = '';
  try { here = decodeURIComponent((location.pathname.split('/').pop()) || ''); } catch (e) { here = ''; }
  if (!here) here = 'index.html';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function url(f) {
    if (f.charAt(0) === '#') return base + 'index.html' + f;
    return base + f.split('/').map(encodeURIComponent).join('/');
  }
  function isHere(f) { return f.split('/').pop() === here; }

  /* ---------- 造訪次數（只存在這個瀏覽器的 localStorage，用來決定下拉選單顯示哪 3 個細項） ---------- */
  var MAX_ITEMS = 3;
  function visits() {
    try { return JSON.parse(localStorage.getItem('nt-visits') || '{}') || {}; } catch (e) { return {}; }
  }
  (function countThisVisit() {
    try {
      if (here === 'index.html') return;
      var k = 'nt-seen:' + here;
      if (sessionStorage.getItem(k)) return;            // 同一個分頁工作階段內，重新整理不重複計算
      sessionStorage.setItem(k, '1');
      var v = visits();
      v[here] = (v[here] || 0) + 1;
      localStorage.setItem('nt-visits', JSON.stringify(v));
    } catch (e) {}
  })();
  /* 取最常造訪的前 MAX_ITEMS 個；次數相同依原本順序；不足就全部列出 */
  function top(items) {
    if (items.length <= MAX_ITEMS) return items;
    var v = visits();
    return items.map(function (p, i) { return { p: p, i: i, n: v[p.file.split('/').pop()] || 0 }; })
      .sort(function (a, b) { return b.n - a.n || a.i - b.i; })
      .slice(0, MAX_ITEMS).map(function (x) { return x.p; });
  }

  /* ---------- 樣式（全部加 nt- 前綴，避免和各頁面原本的 CSS 互相影響） ---------- */
  var css =
    '.nt-bar,.nt-bar *{box-sizing:border-box;margin:0;padding:0;line-height:1.4;letter-spacing:0;text-transform:none}' +
    '.nt-bar{position:relative;z-index:10000;background:#0d1117;border-bottom:1px solid rgba(255,255,255,.08);' +
      'font-family:"Noto Sans TC",-apple-system,"Segoe UI",sans-serif;font-size:14px;color:#8b949e;width:100%}' +
    '.nt-in{max-width:1180px;margin:0 auto;padding:0 20px;height:52px;display:flex;align-items:center;gap:6px}' +
    '.nt-bar a{text-decoration:none;color:#8b949e;font-weight:400;font-style:normal}' +
    '.nt-bar .nt-logo{font-family:"Noto Serif TC",serif;font-size:15px;font-weight:700;color:#58a6ff;margin-right:18px;white-space:nowrap;flex-shrink:0}' +
    '.nt-links{display:flex;align-items:center;gap:2px;flex-wrap:nowrap;min-width:0}' +
    '.nt-item{position:relative}' +
    '.nt-bar .nt-top{display:block;padding:7px 12px;border-radius:6px;font-size:14px;white-space:nowrap;transition:background .12s,color .12s}' +
    '.nt-bar .nt-top:hover,.nt-item:focus-within>.nt-top{background:#1c2128;color:#e6edf3}' +
    '.nt-bar .nt-top.nt-on{color:#58a6ff;background:rgba(88,166,255,.10)}' +
    '.nt-menu{display:none;position:absolute;top:100%;left:0;margin-top:2px;min-width:230px;background:#161b22;' +
      'border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:6px;box-shadow:0 8px 28px rgba(0,0,0,.5)}' +
    '.nt-item:hover>.nt-menu,.nt-item:focus-within>.nt-menu,.nt-item.nt-open>.nt-menu{display:block}' +
    '.nt-bar .nt-menu a{display:block;padding:8px 14px;font-size:14px;border-radius:6px;white-space:nowrap}' +
    '.nt-bar .nt-menu a:hover{background:#1c2128;color:#e6edf3}' +
    '.nt-bar .nt-menu a.nt-cur{color:#58a6ff;background:rgba(88,166,255,.10)}' +
    '.nt-bar .nt-menu a.nt-soon{color:#6e7681;font-style:italic;pointer-events:none}' +
    '.nt-sep{height:1px;background:rgba(255,255,255,.08);margin:5px 4px}' +
    '.nt-burger{display:none;margin-left:auto;background:none;border:1px solid rgba(255,255,255,.18);color:#e6edf3;' +
      'border-radius:6px;padding:5px 10px;font-size:16px;cursor:pointer;font-family:inherit}' +
    '.nt-home{position:fixed;left:16px;bottom:16px;z-index:9990;display:flex;align-items:center;gap:6px;' +
      'background:#161b22;color:#e6edf3;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:9px 15px 9px 12px;' +
      'font:500 13px "Noto Sans TC",-apple-system,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.35);' +
      'opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .18s,transform .18s}' +
    '.nt-home.nt-show{opacity:1;transform:none;pointer-events:auto}' +
    '.nt-home:hover{background:#1c2128;border-color:#58a6ff;color:#58a6ff}' +
    '@media (max-width:820px){' +
      '.nt-in{flex-wrap:wrap;height:auto;min-height:52px;padding:6px 14px}' +
      '.nt-burger{display:block}' +
      '.nt-links{display:none;width:100%;flex-direction:column;align-items:stretch;padding:6px 0 10px}' +
      '.nt-bar.nt-mobile-open .nt-links{display:flex}' +
      '.nt-menu{display:block;position:static;border:none;box-shadow:none;background:transparent;padding:0 0 4px 12px;margin:0}' +
      '.nt-bar .nt-menu a{padding:6px 12px;font-size:13px}' +
    '}' +
    '@media print{.nt-bar,.nt-home{display:none!important}}';

  /* ---------- 導覽列內容 ---------- */
  function build() {
    var html = '<div class="nt-in">' +
      '<a class="nt-logo" href="' + esc(url('index.html')) + '">⬡ HCH Neurology Learning with AI</a>' +
      '<button class="nt-burger" type="button" aria-label="開啟選單" aria-expanded="false">☰</button>' +
      '<div class="nt-links" role="navigation" aria-label="站台導覽">' +
      '<div class="nt-item"><a class="nt-top" href="' + esc(url('index.html')) + '">首頁</a></div>';

    (DATA.cats || []).forEach(function (c) {
      var live = c.items || [], plan = c.planned || [];
      if (!live.length && !plan.length) return;
      var on = live.some(function (p) { return isHere(p.file); });
      var nav = c.nav || c.label;
      var shown = top(live);
      html += '<div class="nt-item"><a class="nt-top' + (on ? ' nt-on' : '') + '" href="' + esc(url('#cat-' + c.key)) + '">' + esc(nav) + ' ▾</a><div class="nt-menu">';
      shown.forEach(function (p) {
        html += '<a href="' + esc(url(p.file)) + '"' + (isHere(p.file) ? ' class="nt-cur" aria-current="page"' : '') + '>' + esc(p.title) + '</a>';
      });
      var room = Math.max(0, MAX_ITEMS - shown.length);
      if (shown.length && plan.length && room) html += '<div class="nt-sep"></div>';
      plan.slice(0, room).forEach(function (p) { html += '<a class="nt-soon" href="#" tabindex="-1">' + esc(p.title) + '（整理中）</a>'; });
      html += '</div></div>';
    });

    var other = DATA.other || [];
    if (other.length) {
      var onO = other.some(function (p) { return isHere(p.file); });
      html += '<div class="nt-item"><a class="nt-top' + (onO ? ' nt-on' : '') + '" href="' + esc(url('#cat-uncategorized')) + '">未分類 ▾</a><div class="nt-menu">';
      top(other).forEach(function (p) {
        html += '<a href="' + esc(url(p.file)) + '"' + (isHere(p.file) ? ' class="nt-cur"' : '') + '>' + esc(p.title) + '</a>';
      });
      html += '</div></div>';
    }
    return html + '</div></div>';
  }

  function mount() {
    if (document.querySelector('.nt-bar')) return;
    var st = document.createElement('style');
    st.id = 'nt-bar-css';
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);

    var bar = document.createElement('div');
    bar.className = 'nt-bar';
    bar.innerHTML = build();

    if (script && script.parentNode === document.body) {
      document.body.insertBefore(bar, script);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }

    /* 手機選單 */
    var burger = bar.querySelector('.nt-burger');
    burger.addEventListener('click', function () {
      var open = bar.classList.toggle('nt-mobile-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    /* 觸控裝置：點分類名稱展開／收合下拉（桌機用滑鼠移上去即可） */
    bar.querySelectorAll('.nt-item').forEach(function (it) {
      var top = it.querySelector('.nt-top');
      if (!it.querySelector('.nt-menu')) return;
      top.addEventListener('click', function (e) {
        if (window.matchMedia('(hover:none)').matches && !it.classList.contains('nt-open')) {
          e.preventDefault();
          bar.querySelectorAll('.nt-open').forEach(function (o) { o.classList.remove('nt-open'); });
          it.classList.add('nt-open');
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!bar.contains(e.target)) bar.querySelectorAll('.nt-open').forEach(function (o) { o.classList.remove('nt-open'); });
    });

    /* 浮動「回首頁」按鈕：捲動離開頁首後出現，確保任何位置都能回去 */
    var home = document.createElement('a');
    home.className = 'nt-home';
    home.href = url('index.html');
    home.setAttribute('aria-label', '回到首頁');
    home.innerHTML = '<span aria-hidden="true">⌂</span><span>首頁</span>';
    document.body.appendChild(home);
    function onScroll() {
      var past = bar.getBoundingClientRect().bottom < 0;
      home.classList.toggle('nt-show', past);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (script && script.parentNode === document.body && document.body) {
    mount();
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
