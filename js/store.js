/* ============================================================
   store.js — localStorage 数据管理
   ============================================================ */
const Store = {
  // ===== 最近识别记录 =====
  getRecent() {
    try {
      return JSON.parse(localStorage.getItem('tea_recent')) || [];
    } catch (e) {
      return [];
    }
  },

  saveRecent(teaData) {
    const records = this.getRecent();
    records.unshift(Object.assign({}, teaData, { timestamp: Date.now() }));
    const trimmed = records.slice(0, 20);
    localStorage.setItem('tea_recent', JSON.stringify(trimmed));
  },

  removeRecent(index) {
    const records = this.getRecent();
    records.splice(index, 1);
    localStorage.setItem('tea_recent', JSON.stringify(records));
  },

  // ===== 收藏 =====
  getFavorites() {
    try {
      return JSON.parse(localStorage.getItem('tea_favorites')) || [];
    } catch (e) {
      return [];
    }
  },

  saveFavorite(teaData) {
    const favs = this.getFavorites();
    // 避免重复
    if (!favs.some(function(f) { return f.id === teaData.id; })) {
      favs.unshift(Object.assign({}, teaData, { savedAt: Date.now() }));
      localStorage.setItem('tea_favorites', JSON.stringify(favs));
    }
  },

  removeFavorite(id) {
    const favs = this.getFavorites().filter(function(f) { return f.id !== id; });
    localStorage.setItem('tea_favorites', JSON.stringify(favs));
  },

  // ===== 设置 =====
  getSetting(key, defaultValue) {
    try {
      const settings = JSON.parse(localStorage.getItem('tea_settings')) || {};
      return settings[key] !== undefined ? settings[key] : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  },

  saveSetting(key, value) {
    const settings = this.getAllSettings();
    settings[key] = value;
    localStorage.setItem('tea_settings', JSON.stringify(settings));
  },

  getAllSettings() {
    try {
      return JSON.parse(localStorage.getItem('tea_settings')) || {};
    } catch (e) {
      return {};
    }
  },

  // ===== 导入/导出 =====
  exportAll() {
    return JSON.stringify({
      recent: this.getRecent(),
      favorites: this.getFavorites(),
      settings: this.getAllSettings(),
      exportedAt: new Date().toISOString()
    }, null, 2);
  },

  importAll(jsonString) {
    var data;
    try {
      data = JSON.parse(jsonString);
    } catch (e) {
      throw new Error('JSON 格式无效');
    }
    if (data.recent) localStorage.setItem('tea_recent', JSON.stringify(data.recent));
    if (data.favorites) localStorage.setItem('tea_favorites', JSON.stringify(data.favorites));
    if (data.settings) localStorage.setItem('tea_settings', JSON.stringify(data.settings));
    return {
      recentCount: data.recent ? data.recent.length : 0,
      favCount: data.favorites ? data.favorites.length : 0
    };
  },

  // ===== 导出 CSV =====
  exportCSV() {
    var records = this.getRecent();
    if (records.length === 0) return '';
    var header = '茶品名称,英文名,品类,产地,置信度,识别时间';
    var rows = records.map(function(r) {
      return [
        r.name || '',
        r.nameEn || '',
        r.category || '',
        r.origin || '',
        r.confidence || '',
        new Date(r.timestamp).toLocaleString()
      ].join(',');
    });
    return header + '\n' + rows.join('\n');
  },

  // ===== 清除 =====
  clearAll() {
    localStorage.removeItem('tea_recent');
    localStorage.removeItem('tea_favorites');
    localStorage.removeItem('tea_settings');
  }
};
