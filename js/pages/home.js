/* ============================================================
   pages/home.js — 导航首页
   ============================================================ */

function renderHome() {
  var t = I18N.t.bind(I18N);
  return `
    <div class="page active">
      <div class="splash-hero">
        <div class="seal-mark">茶<br>言</div>
        <h1>中国茶<br>全球表达</h1>
        <p class="subtitle">Chinese Tea Universal Translator</p>
        <div class="ink-line"></div>
        <p style="font-size:0.85rem;color:var(--ink-gray);max-width:280px;margin:0 auto;">
          ${t('home_tagline')}
        </p>
      </div>

      <div class="hero-cards">
        <div class="hero-card primary" onclick="router.navigate('identify')">
          <span class="card-icon">📷</span>
          <div class="card-body">
            <h3>${t('home_identify_title')}</h3>
            <p>${t('home_identify_desc')}</p>
          </div>
          <span class="card-arrow">→</span>
        </div>
        <div class="hero-card" onclick="router.navigate('flavor')">
          <span class="card-icon">🌐</span>
          <div class="card-body">
            <h3>${t('home_flavor_title')}</h3>
            <p>${t('home_flavor_desc')}</p>
          </div>
          <span class="card-arrow">→</span>
        </div>
      </div>

      <div class="secondary-grid">
        <div class="mini-card" onclick="router.navigate('knowledge')">
          <span class="mi-icon">📚</span>
          <div class="mi-label">${t('home_knowledge')}</div>
        </div>
        <div class="mini-card" onclick="router.navigate('studio')">
          <span class="mi-icon">🎨</span>
          <div class="mi-label">${t('home_studio')}</div>
        </div>
        <div class="mini-card" onclick="router.navigate('tasting')">
          <span class="mi-icon">📋</span>
          <div class="mi-label">${t('home_tasting')}</div>
        </div>
        <div class="mini-card" onclick="router.navigate('settings')">
          <span class="mi-icon">⚙️</span>
          <div class="mi-label">${t('home_settings')}</div>
        </div>
      </div>

      <div class="footer-brand">
        ${t('home_footer')}<br>
        <span>${t('home_footer_sub')}</span>
      </div>
    </div>
  `;
}
