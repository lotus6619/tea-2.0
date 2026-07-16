/* ============================================================
   router.js — Hash 路由系统
   ============================================================ */
class Router {
  constructor() {
    this.routes = {};
    this.currentPage = null;
    this.pageContainer = null;
    this.titleEl = null;
    this.navItems = null;

    window.addEventListener('hashchange', () => this.resolve());
  }

  // 注册页面：router.register('home', 'title_home', renderFunction, afterRenderFn)
  // titleKey 为 i18n key，resolve() 时自动翻译
  // afterRenderFn 可选，在 DOM 渲染后调用
  register(hash, titleKey, renderFn, afterRenderFn) {
    this.routes['#' + hash] = { titleKey, render: renderFn, afterRender: afterRenderFn || null };
  }

  // 初始化：绑定 DOM 元素，设置默认路由
  init(pageContainerId, titleElId, navSelector) {
    this.pageContainer = document.getElementById(pageContainerId);
    this.titleEl = document.getElementById(titleElId);
    this.navItems = document.querySelectorAll(navSelector);

    this.navItems.forEach(item => {
      item.addEventListener('click', () => {
        const page = item.dataset.page;
        if (page) window.location.hash = page;
      });
    });

    if (!window.location.hash) window.location.hash = 'home';
    this.resolve();
  }

  navigate(hash) {
    window.location.hash = hash;
  }

  refresh() {
    this.resolve();
  }

  resolve() {
    const hash = window.location.hash || '#home';
    const route = this.routes[hash];
    if (!route) return;

    // 通过 i18n key 获取翻译后的标题
    if (this.titleEl) {
      this.titleEl.textContent = (typeof I18N !== 'undefined')
        ? I18N.t(route.titleKey)
        : route.titleKey;
    }

    // 更新底部导航高亮
    const pageName = hash.replace('#', '');
    this.navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.page === pageName);
    });

    // 渲染页面内容
    if (this.pageContainer && route.render) {
      this.pageContainer.innerHTML = route.render();
    }

    // 语言切换后更新导航标签
    if (typeof I18N !== 'undefined') {
      I18N.updateNavLabels();
    }

    // 渲染后回调（用于异步加载数据等场景）
    if (route.afterRender) {
      setTimeout(function() { route.afterRender(); }, 50);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

const router = new Router();
