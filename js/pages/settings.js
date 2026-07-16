/* ============================================================
   pages/settings.js — 设置页（含 AI API Key 配置）
   ============================================================ */

function renderSettings() {
  var t = I18N.t.bind(I18N);
  var lang = Store.getSetting('lang', 'zh');
  var market = Store.getSetting('defaultMarket', 'us');
  var autoSave = Store.getSetting('autoSave', true);
  var aiProvider = Store.getSetting('ai_provider', 'qwen');
  var hasApiKey = !!Store.getSetting('ai_api_key', '');

  var providerNames = { qwen: '通义千问 (Qwen)', claude: 'Anthropic Claude', openai: 'OpenAI' };
  var langLabel = { zh: '中文', en: 'English', ja: '日本語' };
  var marketLabels = { us: '🇺🇸 北美', jp: '🇯🇵 日本', fr: '🇫🇷 法国', uk: '🇬🇧 英国', ae: '🇦🇪 中东' };

  return `
    <div class="page active">
      <!-- AI 识别设置 -->
      <div class="settings-section">
        <h3 class="ss-title">🤖 AI 识别设置</h3>
        <div class="setting-row">
          <div>
            <div class="sr-label"><span class="sr-icon">🔑</span> API Key</div>
            <div class="sr-hint">${hasApiKey ? '✅ 已配置 (' + (providerNames[aiProvider] || aiProvider) + ')' : '在阿里云 DashScope 获取 API Key'}</div>
          </div>
          <button class="btn-sm" onclick="showApiKeyInput()">${hasApiKey ? '更换' : '设置'}</button>
        </div>
        <div class="setting-row">
          <span class="sr-label"><span class="sr-icon">🏭</span> AI 提供商</span>
          <span style="font-size:0.85rem;color:var(--tea-brown);cursor:pointer;"
                onclick="cycleAiProvider()">${providerNames[aiProvider] || aiProvider} ▼</span>
        </div>
      </div>

      <!-- 数据管理 -->
      <div class="settings-section">
        <h3 class="ss-title">📦 ${t('settings_data')}</h3>
        <div class="setting-row">
          <div>
            <div class="sr-label"><span class="sr-icon">📥</span> ${t('settings_import_label')}</div>
            <div class="sr-hint">${t('settings_import_hint')}</div>
          </div>
          <button class="btn-sm" onclick="document.getElementById('importFile').click()">${t('settings_import_btn')}</button>
          <input type="file" id="importFile" accept=".json" style="display:none" onchange="handleImport(event)">
        </div>
        <div class="setting-row">
          <div>
            <div class="sr-label"><span class="sr-icon">📤</span> ${t('settings_export_label')}</div>
            <div class="sr-hint">${t('settings_export_hint')}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn-sm" onclick="exportData('json')">JSON</button>
            <button class="btn-sm" onclick="exportData('csv')">CSV</button>
          </div>
        </div>
        <div class="setting-row">
          <div>
            <div class="sr-label"><span class="sr-icon">🗑️</span> ${t('settings_clear_label')}</div>
            <div class="sr-hint">${t('settings_clear_hint')}</div>
          </div>
          <button class="btn-sm btn-danger" onclick="clearAllData()">${t('settings_clear_btn')}</button>
        </div>
      </div>

      <!-- 偏好设置 -->
      <div class="settings-section">
        <h3 class="ss-title">⚙️ ${t('settings_prefs')}</h3>
        <div class="setting-row">
          <span class="sr-label"><span class="sr-icon">🌐</span> ${t('settings_lang')}</span>
          <span style="font-size:0.85rem;color:var(--tea-brown);cursor:pointer;"
                onclick="cycleSetting('lang', ['zh','en','ja'], ['中文','English','日本語'])">${langLabel[lang] || '中文'} ▼</span>
        </div>
        <div class="setting-row">
          <span class="sr-label"><span class="sr-icon">🎯</span> ${t('settings_market')}</span>
          <span style="font-size:0.85rem;color:var(--tea-brown);cursor:pointer;"
                onclick="cycleSetting('defaultMarket', ['us','jp','fr','uk','ae'], ['🇺🇸 北美','🇯🇵 日本','🇫🇷 法国','🇬🇧 英国','🇦🇪 中东'])">${marketLabels[market] || '🇺🇸 北美'} ▼</span>
        </div>
        <div class="setting-row">
          <span class="sr-label"><span class="sr-icon">💾</span> ${t('settings_autosave')}</span>
          <span style="font-size:0.85rem;color:${autoSave ? 'var(--bamboo-green)' : 'var(--ink-light)'};cursor:pointer;"
                onclick="toggleAutoSave()">${autoSave ? t('settings_autosave_on') + ' ✓' : t('settings_autosave_off') + ' ✗'}</span>
        </div>
      </div>

      <div class="about-line">${t('settings_about')}<br>八马茶业 × 2026 AI 先锋未来人才大赛</div>
    </div>
  `;
}

// ===== AI Key =====
function showApiKeyInput() {
  var current = Store.getSetting('ai_api_key', '');
  var key = prompt('请输入 API Key（留空清除）', current);
  if (key === null) return;
  if (key.trim() === '') {
    Store.saveSetting('ai_api_key', '');
    Utils.showToast('API Key 已清除', 'info');
  } else {
    Store.saveSetting('ai_api_key', key.trim());
    Utils.showToast('API Key 已保存 ✓', 'success');
  }
  router.refresh();
}

function cycleAiProvider() {
  var providers = ['qwen', 'claude', 'openai'];
  var current = Store.getSetting('ai_provider', 'qwen');
  var idx = providers.indexOf(current);
  if (idx === -1) idx = 0;
  Store.saveSetting('ai_provider', providers[(idx + 1) % providers.length]);
  router.refresh();
}

// ===== 原有 =====
function cycleSetting(key, values, labels) {
  var current = Store.getSetting(key, values[0]);
  var idx = values.indexOf(current);
  if (idx === -1) idx = 0;
  Store.saveSetting(key, values[(idx + 1) % values.length]);
  if (key === 'lang') { I18N.setLang(values[(idx + 1) % values.length]); }
  else { router.refresh(); }
}

function toggleAutoSave() {
  Store.saveSetting('autoSave', !Store.getSetting('autoSave', true));
  router.refresh();
}

function exportData(format) {
  var content, filename, mimeType;
  if (format === 'json') {
    content = Store.exportAll(); filename = 'tea-data-backup.json'; mimeType = 'application/json';
  } else {
    content = Store.exportCSV();
    if (!content) { Utils.showToast(I18N.t('settings_no_data'), 'error'); return; }
    filename = 'tea-records.csv'; mimeType = 'text/csv;charset=utf-8';
  }
  var blob = new Blob(['﻿' + content], { type: mimeType });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
  Utils.showToast(I18N.t('settings_export_label') + ' ✓', 'success');
}

function handleImport(event) {
  var file = event.target.files[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.json')) {
    Utils.showToast(I18N.t('settings_import_only_json'), 'error');
    event.target.value = ''; return;
  }
  var reader = new FileReader();
  reader.onload = function(e) {
    try {
      var result = Store.importAll(e.target.result);
      Utils.showToast(I18N.t('settings_import_ok') + '! (' + result.recentCount + ' records)', 'success');
      router.refresh();
    } catch (err) { Utils.showToast(I18N.t('settings_import_fail'), 'error'); }
    event.target.value = '';
  };
  reader.onerror = function() { Utils.showToast('File read error', 'error'); event.target.value = ''; };
  reader.readAsText(file);
}

function clearAllData() {
  if (confirm(I18N.t('settings_clear_confirm'))) { Store.clearAll(); router.refresh(); }
}
