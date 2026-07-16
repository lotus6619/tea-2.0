/* ============================================================
   app.js — 应用入口
   ============================================================ */

// ==== 注册路由（使用 i18n key 作为标题）====
router.register('home',      'title_home',      renderHome);
router.register('identify',  'title_identify',  renderIdentify);
router.register('result',    'title_result',    renderResult, loadResultData);
router.register('flavor',    'title_flavor',    renderFlavor);
router.register('tasting',   'title_tasting',   renderTastingCard);
router.register('knowledge', 'title_knowledge', renderKnowledge);
router.register('studio',    'title_studio',    renderStudio);
router.register('settings',  'title_settings',  renderSettings);

// ==== 启动应用 ====
document.addEventListener('DOMContentLoaded', () => {
  I18N.init();
  router.init('page-content', 'pageTitle', '.nav-item');
});
