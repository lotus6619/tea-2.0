/* ============================================================
   pages/flavor.js — 风味翻译页
   ============================================================ */

var MARKETS = [
  { code: 'us', flag: '🇺🇸', label: '北美', ref: '🍷 红酒体系 + ☕ 精品咖啡对照' },
  { code: 'jp', flag: '🇯🇵', label: '日本', ref: '🍵 抹茶 · 煎茶体系对照' },
  { code: 'fr', flag: '🇫🇷', label: '法国', ref: '🍷 红酒 AOC 体系对照' },
  { code: 'uk', flag: '🇬🇧', label: '英国', ref: '🫖 下午茶 + 🥃 威士忌体系对照' },
  { code: 'ae', flag: '🇦🇪', label: '中东', ref: '☕ 香料 · 传统茶饮体系对照' }
];

var FLAVOR_MAP = {
  '兰花香':   { us: 'Sauvignon Blanc floral notes',   jp: '白ワインの花の香り',    fr: 'Notes florales de Sauvignon Blanc', uk: 'Floral white wine notes',        ae: 'Jasmine floral essence' },
  '观音韵':   { us: 'Chablis mineral finish',          jp: 'ミネラル感のある余韻',   fr: 'Finale minérale de Chablis',        uk: 'Mineral complexity',             ae: 'Pure mountain spring character' },
  '回甘强':   { us: 'Lingering natural sweetness',     jp: '長く続く自然な甘み',    fr: 'Douceur naturelle persistante',     uk: 'Honeyed finish',                 ae: 'Date-sweet aftertaste' },
  '矿物感':   { us: 'Stony minerality',                jp: '石のようなミネラル感',   fr: 'Minéralité pierreuse',              uk: 'Stone-fruit mineral edge',        ae: 'Pure mineral clarity' },
  '岩骨花香': { us: 'Rock-tea florals',                jp: '岩の花の香り',          fr: 'Fleurs de roche',                   uk: 'Highland rock florals',           ae: 'Mountain rock flower essence' },
  '炭焙焦糖香':{ us: 'Smoky caramel roast',            jp: 'スモーキーなキャラメル', fr: 'Caramel fumé torréfié',             uk: 'Smoky caramel warmth',            ae: 'Dark-roasted caramel depth' },
  '岩韵':     { us: 'Rock-essence minerality',         jp: '岩韻（がんいん）',       fr: 'Essence de roche',                  uk: 'Cliff-side mineral character',    ae: 'Ancient rock spirit' },
  '厚重感':   { us: 'Full-bodied weight',              jp: '重厚な飲みごたえ',       fr: 'Corps ample et puissant',           uk: 'Heavy, warming body',             ae: 'Rich, weighted presence' }
};

var currentMarket = 'us';

function getCurrentTea() {
  try {
    var data = sessionStorage.getItem('currentTeaData');
    if (data) return JSON.parse(data);
  } catch (e) {}
  return {
    id: 'tieguanyin', name: '铁观音', nameEn: 'Tieguanyin · Iron Goddess of Mercy',
    flavorTags: ['兰花香', '观音韵', '回甘强', '矿物感'],
    translations: {
      us: 'Floral like a Napa Valley Sauvignon Blanc, with the mineral complexity of a Chablis. A lingering natural sweetness with zero bitterness.',
      jp: '玉露のような旨みに、蘭の花のような清らかな香りが重なる。余韻は長く、甘みが続く。',
      fr: 'Un blanc de Bourgogne floral, avec une finale minérale. La douceur persiste en bouche.',
      uk: 'Like a delicate Darjeeling first flush — floral, bright, with a honeyed finish reminiscent of a Highland single malt.',
      ae: 'A refined depth like aged cardamom, with jasmine-like floral notes and a honey-smooth aftertaste.'
    }
  };
}

function renderFlavor() {
  var t = I18N.t.bind(I18N);
  var tea = getCurrentTea();
  currentMarket = Store.getSetting('defaultMarket', 'us');
  var market = MARKETS.find(function(m) { return m.code === currentMarket; }) || MARKETS[0];

  var mappingRows = tea.flavorTags.map(function(tag) {
    var term = FLAVOR_MAP[tag];
    var target = term ? (term[currentMarket] || term['us']) : '—';
    return '<tr><td class="chinese">' + tag + '</td><td class="arrow">→</td><td class="target">' + target + '</td></tr>';
  }).join('');

  var tabsHTML = MARKETS.map(function(m) {
    var cls = m.code === currentMarket ? 'market-tab active' : 'market-tab';
    return '<span class="' + cls + '" onclick="switchMarket(\'' + m.code + '\')">' + m.flag + ' ' + m.label + '</span>';
  }).join('');

  return `
    <div class="page active">
      <div class="tea-chip">🍃 ${t('flavor_tea_label')}：${tea.name} ${tea.nameEn}</div>
      <p style="font-size:0.82rem;color:var(--ink-light);margin-bottom:10px;">${t('flavor_select_market')}</p>
      <div class="market-tabs">${tabsHTML}</div>

      <div class="translation-card">
        <div class="ref-badge">${market.ref}</div>
        <div class="t-text">"${(tea.translations[currentMarket] || tea.translations['us']).replace(/"/g, '\\"')}"</div>
        <table class="mapping-table">
          <thead><tr><th>${t('flavor_cn_header')}</th><th></th><th>${t('flavor_target_header')}</th></tr></thead>
          <tbody>${mappingRows}</tbody>
        </table>
      </div>

      <div style="display:flex;gap:12px;margin-top:16px;">
        <button class="btn btn-outline" style="flex:1;" onclick="copyTranslation()">${t('flavor_btn_copy')}</button>
        <button class="btn btn-primary" style="flex:1;" onclick="cycleMarket()">${t('flavor_btn_switch')}</button>
      </div>
    </div>
  `;
}

function switchMarket(code) {
  currentMarket = code;
  Store.saveSetting('defaultMarket', code);
  router.refresh();
}

function cycleMarket() {
  var idx = MARKETS.findIndex(function(m) { return m.code === currentMarket; });
  switchMarket(MARKETS[(idx + 1) % MARKETS.length].code);
}

function copyTranslation() {
  var tea = getCurrentTea();
  var text = tea.translations[currentMarket] || tea.translations['us'];
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function() { Utils.showToast(I18N.t('flavor_copied'), 'success'); });
  } else {
    var ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    Utils.showToast(I18N.t('flavor_copied'), 'success');
  }
}
