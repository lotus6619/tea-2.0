/* ============================================================
   pages/knowledge.js — 茶文化知识库
   ============================================================ */

function renderKnowledge() {
  var t = I18N.t.bind(I18N);
  return `
    <div class="page active">
      <div class="search-bar">
        <span>🔍</span>
        <input type="text" placeholder="${t('knowledge_search')}" oninput="filterKnowledge(this.value)">
      </div>

      <div class="knowledge-grid" id="knowledgeGrid">
        <div class="knowledge-card" onclick="router.navigate('home')">
          <span class="kc-icon">🍃</span>
          <div class="kc-title">${t('knowledge_varieties')}</div>
          <div class="kc-sub">${t('knowledge_varieties_sub')}</div>
        </div>
        <div class="knowledge-card" onclick="router.navigate('home')">
          <span class="kc-icon">🌍</span>
          <div class="kc-title">${t('knowledge_regions')}</div>
          <div class="kc-sub">${t('knowledge_regions_sub')}</div>
        </div>
        <div class="knowledge-card" onclick="router.navigate('home')">
          <span class="kc-icon">🔧</span>
          <div class="kc-title">${t('knowledge_craft')}</div>
          <div class="kc-sub">${t('knowledge_craft_sub')}</div>
        </div>
        <div class="knowledge-card" onclick="router.navigate('home')">
          <span class="kc-icon">📖</span>
          <div class="kc-title">${t('knowledge_heritage')}</div>
          <div class="kc-sub">${t('knowledge_heritage_sub')}</div>
        </div>
      </div>

      <div class="recent-section">
        <div class="section-label">── ${t('knowledge_recent')} ──</div>
        <div class="recent-item"><span class="ri-icon">🍃</span><span class="ri-name">铁观音品种详解</span><span class="ri-time">→</span></div>
        <div class="recent-item"><span class="ri-icon">🌍</span><span class="ri-name">武夷山岩茶产区</span><span class="ri-time">→</span></div>
        <div class="recent-item"><span class="ri-icon">📖</span><span class="ri-name">八马茶业三百年传承</span><span class="ri-time">→</span></div>
      </div>
    </div>
  `;
}

function filterKnowledge(query) {
  var cards = document.querySelectorAll('#knowledgeGrid .knowledge-card');
  if (!query) { cards.forEach(function(c) { c.style.display = ''; }); return; }
  var q = query.toLowerCase();
  cards.forEach(function(c) {
    var text = (c.textContent || '').toLowerCase();
    c.style.display = text.indexOf(q) !== -1 ? '' : 'none';
  });
}
