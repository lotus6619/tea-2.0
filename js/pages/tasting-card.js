/* ============================================================
   pages/tasting-card.js — 品鉴卡页
   ============================================================ */

function getTastingTea() {
  try {
    var data = sessionStorage.getItem('currentTeaData');
    if (data) return JSON.parse(data);
  } catch (e) {}
  return {
    id: 'tieguanyin', name: '铁观音', nameEn: 'Tieguanyin',
    category: '青茶（乌龙茶）', origin: '福建安溪',
    flavorProfile: { '花香': 4, '果香': 2, '焙火': 3, '鲜爽': 4, '甘甜': 4, '醇厚': 3 },
    brewGuide: { waterTemp: '95°C', ratio: '1 : 20', firstSteep: '10 秒出汤', maxSteeps: '7 次以上', vessel: '盖碗 / 紫砂壶' },
    translations: {
      us: 'Floral like a Napa Valley Sauvignon Blanc, with the mineral complexity of a Chablis.',
      jp: '玉露のような旨みに、蘭の花のような清らかな香りが重なる。',
      fr: 'Un blanc de Bourgogne floral, avec une finale minérale.'
    }
  };
}

function renderDots(score, max) {
  max = max || 5;
  var html = '';
  for (var i = 0; i < max; i++) {
    html += i < score ? '<span class="wl-dot filled"></span>' : '<span class="wl-dot empty"></span>';
  }
  return html;
}

function renderTastingCard() {
  var t = I18N.t.bind(I18N);
  var tea = getTastingTea();
  var fp = tea.flavorProfile;
  var bg = tea.brewGuide;
  var tr = tea.translations;

  var labels = [];
  for (var key in fp) {
    if (fp.hasOwnProperty(key)) {
      labels.push(
        '<div class="wl-item">' +
        renderDots(fp[key], 5) + ' ' + key +
        '</div>'
      );
    }
  }

  var stripItems = '';
  var flags = { us: '🇺🇸', jp: '🇯🇵', fr: '🇫🇷', uk: '🇬🇧', ae: '🇦🇪' };
  for (var code in tr) {
    if (tr.hasOwnProperty(code) && flags[code]) {
      var txt = tr[code].substring(0, 80) + (tr[code].length > 80 ? '…' : '');
      stripItems +=
        '<div class="ts-item">' +
        '<span class="ts-flag">' + flags[code] + '</span>' +
        '<span class="ts-desc">' + txt + '</span>' +
        '</div>';
    }
  }

  return `
    <div class="page active">
      <div class="card-shell">
        <div class="card-tea-header">
          <div class="card-thumb">🍃</div>
          <div class="card-tea-info">
            <h3>${tea.name}</h3>
            <p class="card-sub">${tea.nameEn} · ${tea.category}</p>
            <p class="card-sub">${t('tasting_origin')}：${tea.origin} · 2026 春茶</p>
          </div>
        </div>

        <h4 style="font-family:var(--font-song);font-size:0.9rem;color:var(--tea-brown);margin-bottom:8px;">🍥 ${t('tasting_flavor_wheel')}</h4>
        <div class="flavor-wheel">
          <div class="wheel-ring"><span class="wheel-center">${t('tasting_wheel_center')}</span></div>
          <div class="wheel-labels">${labels.join('')}</div>
        </div>

        <div class="brew-guide">
          <h4>🫖 ${t('tasting_brew_guide')}</h4>
          <div class="brew-params">
            <div class="brew-param"><span class="bp-label">${t('tasting_water_temp')}</span><span class="bp-value">${bg.waterTemp}</span></div>
            <div class="brew-param"><span class="bp-label">${t('tasting_ratio')}</span><span class="bp-value">${bg.ratio}</span></div>
            <div class="brew-param"><span class="bp-label">${t('tasting_first_steep')}</span><span class="bp-value">${bg.firstSteep}</span></div>
            <div class="brew-param"><span class="bp-label">${t('tasting_max_steeps')}</span><span class="bp-value">${bg.maxSteeps}</span></div>
            <div class="brew-param" style="grid-column:1/-1;"><span class="bp-label">${t('tasting_vessel')}</span><span class="bp-value">${bg.vessel}</span></div>
          </div>
        </div>

        <div class="trans-strip" style="margin-top:16px;">${stripItems}</div>
      </div>

      <div style="text-align:center;margin-top:12px;font-size:0.75rem;color:var(--ink-light);">
        🏷️ ${t('tasting_brand')}
      </div>
    </div>
  `;
}
