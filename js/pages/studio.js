/* ============================================================
   pages/studio.js — 内容工坊
   ============================================================ */

var studioState = { selectedTea: 'tieguanyin', selectedMarket: 'us', selectedMaterials: ['tastingCard', 'instagram'] };

var STUDIO_TEAS = [
  { id: 'tieguanyin', name: '铁观音', icon: '🍃' },
  { id: 'dahongpao', name: '大红袍', icon: '🍂' },
  { id: 'longjing', name: '龙井', icon: '🌱' },
  { id: 'puer', name: '普洱', icon: '🟤' },
  { id: 'baihaoyinzhen', name: '白毫银针', icon: '🤍' }
];

var STUDIO_MARKETS = [
  { code: 'us', flag: '🇺🇸', label: '北美' },
  { code: 'jp', flag: '🇯🇵', label: '日本' },
  { code: 'fr', flag: '🇫🇷', label: '法国' },
  { code: 'uk', flag: '🇬🇧', label: '英国' }
];

var MATERIAL_TYPES = [
  { id: 'tastingCard', label: '品鉴卡' },
  { id: 'instagram', label: 'Instagram 文案' },
  { id: 'tiktok', label: 'TikTok 脚本' },
  { id: 'storeScript', label: '门店话术' },
  { id: 'productPage', label: '产品详情页' }
];

function renderStudio() {
  var t = I18N.t.bind(I18N);

  var teaChips = STUDIO_TEAS.map(function(tea) {
    var cls = tea.id === studioState.selectedTea ? 'chip selected' : 'chip';
    return '<span class="' + cls + '" onclick="selectTea(\'' + tea.id + '\')">' + tea.icon + ' ' + tea.name + '</span>';
  }).join('');

  var marketChips = STUDIO_MARKETS.map(function(m) {
    var cls = m.code === studioState.selectedMarket ? 'chip selected' : 'chip';
    return '<span class="' + cls + '" onclick="selectMarket(\'' + m.code + '\')">' + m.flag + ' ' + m.label + '</span>';
  }).join('');

  var checkboxes = MATERIAL_TYPES.map(function(mt) {
    var checked = studioState.selectedMaterials.indexOf(mt.id) !== -1;
    return '<label class="check-option" onclick="toggleMaterial(\'' + mt.id + '\')">' +
      '<span class="check-box' + (checked ? ' checked' : '') + '">' + (checked ? '✓' : '') + '</span>' +
      mt.label + '</label>';
  }).join('');

  var hasResults = sessionStorage.getItem('studioResults');
  var resultsHTML = '';
  if (hasResults) {
    resultsHTML = getResultsHTML();
  }

  return `
    <div class="page active">
      <div class="studio-step">
        <div class="step-label">${t('studio_step1')}</div>
        <div class="chip-row">${teaChips}</div>
      </div>
      <div class="studio-step">
        <div class="step-label">${t('studio_step2')}</div>
        <div class="chip-row">${marketChips}</div>
      </div>
      <div class="studio-step">
        <div class="step-label">${t('studio_step3')}</div>
        <div class="checkbox-row">${checkboxes}</div>
      </div>

      <button class="btn btn-primary btn-full" onclick="generateContent()"
              ${studioState.selectedMaterials.length === 0 ? 'disabled' : ''}>${t('studio_btn_generate')}</button>
      <div id="resultsArea">${resultsHTML}</div>
    </div>
  `;
}

function getResultsHTML() {
  var t = I18N.t.bind(I18N);
  var selectedMaterialDefs = MATERIAL_TYPES.filter(function(mt) {
    return studioState.selectedMaterials.indexOf(mt.id) !== -1;
  });
  var tea = STUDIO_TEAS.find(function(t) { return t.id === studioState.selectedTea; }) || STUDIO_TEAS[0];
  var market = STUDIO_MARKETS.find(function(m) { return m.code === studioState.selectedMarket; });

  var items = selectedMaterialDefs.map(function(mt) {
    var displayName = tea.name + '_' + mt.label + '_' + (market ? market.label : '') + '版';
    return '<div class="gen-item"><span class="gi-icon">📄</span><span class="gi-name">' + displayName + '</span>' +
      '<div class="gi-actions">' +
      '<button class="btn-sm" onclick="previewContent(\'' + mt.id + '\')">' + t('studio_btn_preview') + '</button>' +
      '<button class="btn-sm" onclick="downloadContent(\'' + mt.id + '\')">' + t('studio_btn_download') + '</button>' +
      '</div></div>';
  }).join('');

  return '<div class="section-label" style="margin-top:16px;">── ' + t('studio_results') + ' ──</div>' +
    '<div class="generated-list">' + items + '</div>';
}

function selectTea(id) { studioState.selectedTea = id; router.refresh(); }
function selectMarket(code) { studioState.selectedMarket = code; router.refresh(); }

function toggleMaterial(id) {
  var idx = studioState.selectedMaterials.indexOf(id);
  if (idx !== -1) { studioState.selectedMaterials.splice(idx, 1); }
  else { studioState.selectedMaterials.push(id); }
  router.refresh();
}

function generateContent() {
  if (studioState.selectedMaterials.length === 0) return;
  sessionStorage.setItem('studioResults', 'true');
  router.refresh();
}

function previewContent(materialId) {
  var previews = {
    tastingCard: '【品鉴卡】\n茶品详情 + 风味描述 + 冲泡建议',
    instagram: '📷 Instagram 文案\n\n品牌故事 + 品鉴笔记 + 生活场景',
    tiktok: '🎬 TikTok 脚本\n\n30秒结构：开场→品鉴→故事→CTA',
    storeScript: '🗣️ 门店话术\n\n欢迎词 + 产品介绍 + 品鉴引导',
    productPage: '📝 产品详情页\n\n标题 + 产地 + 风味 + 冲泡参数'
  };
  alert(previews[materialId] || '预览内容生成中...');
}

function downloadContent(materialId) {
  var tea = STUDIO_TEAS.find(function(t) { return t.id === studioState.selectedTea; });
  var material = MATERIAL_TYPES.find(function(mt) { return mt.id === materialId; });
  var market = STUDIO_MARKETS.find(function(m) { return m.code === studioState.selectedMarket; });
  var content = '茶品：' + (tea ? tea.name : '—') + '\n物料：' + (material ? material.label : '—') + '\n市场：' + (market ? market.label : '—') + '\n\n内容已生成。';
  var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = (tea ? tea.name : 'tea') + '_' + (material ? material.label : '') + '_' + (market ? market.label : '') + '版.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
