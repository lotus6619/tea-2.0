/* ============================================================
   i18n.js — 多语言支持（中文 / English / 日本語）
   ============================================================ */
const I18N = {
  currentLang: 'zh',

  dict: {
    zh: {
      // 导航
      nav_home: '首页', nav_identify: '识茶', nav_translate: '翻译',
      nav_tasting: '品鉴', nav_settings: '设置',
      // 页面标题
      title_home: '中国茶全球表达', title_identify: '拍照识茶',
      title_result: '识别结果', title_flavor: '风味翻译',
      title_tasting: '品鉴卡', title_knowledge: '茶文化知识库',
      title_studio: '内容工坊', title_settings: '设置',
      // 拍照识茶
      identify_hint: '请将茶叶 / 茶汤 / 包装<br>置于框内拍摄',
      identify_btn_album: '📁 从相册选择',
      identify_btn_camera: '📸 拍照',
      identify_btn_start: '🔍 开始识别',
      identify_recent: '最近识别',
      identify_empty: '暂无记录',
      // 识别结果
      result_confidence: 'AI 识别置信度',
      result_btn_flavor: '查看风味翻译 →',
      result_btn_flavor_desc: '用红酒 / 咖啡的语言重新理解这杯茶',
      result_btn_tasting: '查看完整品鉴卡 →',
      result_btn_tasting_desc: '冲泡指南 · 产地故事 · 品质等级',
      result_btn_save: '💾 保存到我的档案',
      result_btn_share: '📤 分享品鉴卡',
      result_saved: '已保存到我的档案',
      result_shared: '已复制分享链接',
      // 风味翻译
      flavor_tea_label: '当前茶品',
      flavor_select_market: '选择对照市场：',
      flavor_btn_copy: '📋 复制品鉴文案',
      flavor_btn_switch: '🌏 切换市场',
      flavor_copied: '已复制到剪贴板',
      flavor_cn_header: '中文风味',
      flavor_target_header: '对照翻译',
      // 品鉴卡
      tasting_flavor_wheel: '风味轮',
      tasting_wheel_center: '风味<br>轮盘',
      tasting_brew_guide: '冲泡指南',
      tasting_water_temp: '水温',
      tasting_ratio: '茶水比',
      tasting_first_steep: '第一泡',
      tasting_max_steeps: '可冲泡',
      tasting_vessel: '建议器具',
      tasting_origin: '产地',
      tasting_brand: '八马茶业 · 十三代非遗传承',
      // 知识库
      knowledge_search: '搜索茶品种、产地、工艺...',
      knowledge_varieties: '品种探索',
      knowledge_varieties_sub: '六大茶类 · 100+ 品种',
      knowledge_regions: '产地探索',
      knowledge_regions_sub: '核心产区 · 风土解密',
      knowledge_craft: '工艺库',
      knowledge_craft_sub: '制茶工序 · 非遗技艺',
      knowledge_heritage: '品牌文化',
      knowledge_heritage_sub: '八马故事 · 十三代传承',
      knowledge_recent: '最近浏览',
      // 内容工坊
      studio_step1: '第 1 步：选择茶品',
      studio_step2: '第 2 步：选择目标市场',
      studio_step3: '第 3 步：选择物料类型（可多选）',
      studio_btn_generate: '✨ 一键生成',
      studio_results: '生成结果',
      studio_btn_preview: '预览',
      studio_btn_download: '下载',
      // 设置
      settings_data: '数据管理',
      settings_import_label: '导入数据',
      settings_import_hint: '从 JSON 文件导入品鉴记录和收藏',
      settings_import_btn: '选择文件',
      settings_import_ok: '导入成功',
      settings_import_fail: '导入失败：文件格式无效',
      settings_import_only_json: '仅支持 JSON 格式文件',
      settings_export_label: '导出数据',
      settings_export_hint: '导出全部品鉴记录、收藏、偏好',
      settings_clear_label: '清除缓存',
      settings_clear_hint: '清除浏览器中所有本地数据',
      settings_clear_btn: '清除全部',
      settings_clear_confirm: '确定清除所有数据？此操作不可恢复！',
      settings_no_data: '暂无数据可导出',
      settings_prefs: '偏好设置',
      settings_lang: '界面语言',
      settings_market: '默认对照市场',
      settings_autosave: '自动保存',
      settings_autosave_on: '已开启',
      settings_autosave_off: '已关闭',
      settings_about: '版本 v1.0 · 数据存储于浏览器本地',
      // 通用
      loading: '加载中...',
      error_img: '图片处理失败，请重试',
      // 首页
      home_tagline: '拍一杯茶，让世界说得清、喝得懂、传得开',
      home_identify_title: '拍照识茶',
      home_identify_desc: '拍照或上传，秒懂这杯茶',
      home_flavor_title: '风味翻译',
      home_flavor_desc: '用红酒/咖啡的语言重新理解中国茶',
      home_knowledge: '茶文化知识库',
      home_studio: '内容工坊',
      home_tasting: '品鉴卡',
      home_settings: '设置',
      home_footer: '八马茶业 × AI 先锋未来人才大赛',
      home_footer_sub: '十三代非遗传承 · 中国茶走向世界'
    },
    en: {
      nav_home: 'Home', nav_identify: 'Identify', nav_translate: 'Translate',
      nav_tasting: 'Tasting', nav_settings: 'Settings',
      title_home: 'Chinese Tea Translator', title_identify: 'Identify Tea',
      title_result: 'Result', title_flavor: 'Flavor Translate',
      title_tasting: 'Tasting Card', title_knowledge: 'Knowledge Base',
      title_studio: 'Content Studio', title_settings: 'Settings',
      identify_hint: 'Place tea leaves / tea soup / packaging<br>in the frame',
      identify_btn_album: '📁 From Album',
      identify_btn_camera: '📸 Take Photo',
      identify_btn_start: '🔍 Identify',
      identify_recent: 'Recent',
      identify_empty: 'No records',
      result_confidence: 'AI Confidence',
      result_btn_flavor: 'View Flavor Translation →',
      result_btn_flavor_desc: 'Understand this tea through wine & coffee language',
      result_btn_tasting: 'View Full Tasting Card →',
      result_btn_tasting_desc: 'Brew guide · Origin story · Quality grade',
      result_btn_save: '💾 Save to My Archive',
      result_btn_share: '📤 Share Tasting Card',
      result_saved: 'Saved to archive',
      result_shared: 'Share link copied',
      flavor_tea_label: 'Current Tea',
      flavor_select_market: 'Select target market:',
      flavor_btn_copy: '📋 Copy Text',
      flavor_btn_switch: '🌏 Switch Market',
      flavor_copied: 'Copied to clipboard',
      flavor_cn_header: 'Chinese Flavor',
      flavor_target_header: 'Translation',
      tasting_flavor_wheel: 'Flavor Wheel',
      tasting_wheel_center: 'Flavor<br>Wheel',
      tasting_brew_guide: 'Brew Guide',
      tasting_water_temp: 'Water Temp',
      tasting_ratio: 'Tea Ratio',
      tasting_first_steep: 'First Steep',
      tasting_max_steeps: 'Max Steeps',
      tasting_vessel: 'Vessel',
      tasting_origin: 'Origin',
      tasting_brand: 'Bama Tea · 13 Generations Heritage',
      knowledge_search: 'Search tea varieties, origins, crafts...',
      knowledge_varieties: 'Varieties',
      knowledge_varieties_sub: '6 Tea Types · 100+ Varieties',
      knowledge_regions: 'Regions',
      knowledge_regions_sub: 'Core Origins · Terroir Guide',
      knowledge_craft: 'Craft Gallery',
      knowledge_craft_sub: 'Tea Making · Heritage Skills',
      knowledge_heritage: 'Brand Culture',
      knowledge_heritage_sub: 'Bama Story · 13 Generations',
      knowledge_recent: 'Recent',
      studio_step1: 'Step 1: Select Tea',
      studio_step2: 'Step 2: Select Market',
      studio_step3: 'Step 3: Select Material (multi)',
      studio_btn_generate: '✨ Generate',
      studio_results: 'Results',
      studio_btn_preview: 'Preview',
      studio_btn_download: 'Download',
      settings_data: 'Data Management',
      settings_import_label: 'Import Data',
      settings_import_hint: 'Import tasting records & favorites from JSON',
      settings_import_btn: 'Choose File',
      settings_import_ok: 'Import successful',
      settings_import_fail: 'Import failed: invalid format',
      settings_import_only_json: 'Only JSON files are supported',
      settings_export_label: 'Export Data',
      settings_export_hint: 'Export all records, favorites & preferences',
      settings_clear_label: 'Clear Cache',
      settings_clear_hint: 'Clear all local browser data',
      settings_clear_btn: 'Clear All',
      settings_clear_confirm: 'Clear all data? This cannot be undone!',
      settings_no_data: 'No data to export',
      settings_prefs: 'Preferences',
      settings_lang: 'Language',
      settings_market: 'Default Market',
      settings_autosave: 'Auto Save',
      settings_autosave_on: 'On',
      settings_autosave_off: 'Off',
      settings_about: 'v1.0 · Data stored locally in browser',
      loading: 'Loading...',
      error_img: 'Image processing failed, please retry',
      home_tagline: 'Snap a cup of tea, let the world understand, appreciate, and share it',
      home_identify_title: 'Identify Tea',
      home_identify_desc: 'Snap or upload, know your tea instantly',
      home_flavor_title: 'Flavor Translate',
      home_flavor_desc: 'Understand Chinese tea through wine & coffee language',
      home_knowledge: 'Knowledge Base',
      home_studio: 'Content Studio',
      home_tasting: 'Tasting Card',
      home_settings: 'Settings',
      home_footer: 'Bama Tea × AI Pioneer Future Talent Competition',
      home_footer_sub: '13 Generations Heritage · Chinese Tea Goes Global'
    },
    ja: {
      nav_home: 'ホーム', nav_identify: '識別', nav_translate: '翻訳',
      nav_tasting: '品鑑', nav_settings: '設定',
      title_home: '中国茶グローバル表現', title_identify: '写真で識別',
      title_result: '識別結果', title_flavor: '風味翻訳',
      title_tasting: '品鑑カード', title_knowledge: '茶文化知識庫',
      title_studio: 'コンテンツ工房', title_settings: '設定',
      identify_hint: '茶葉 / 茶湯 / パッケージを<br>枠内に入れて撮影',
      identify_btn_album: '📁 アルバムから',
      identify_btn_camera: '📸 撮影',
      identify_btn_start: '🔍 識別開始',
      identify_recent: '最近',
      identify_empty: '記録なし',
      result_confidence: 'AI 識別信頼度',
      result_btn_flavor: '風味翻訳を見る →',
      result_btn_flavor_desc: 'ワイン・コーヒーの言葉で理解する',
      result_btn_tasting: '品鑑カードを見る →',
      result_btn_tasting_desc: '抽出ガイド · 産地物語 · 品質等級',
      result_btn_save: '💾 アーカイブに保存',
      result_btn_share: '📤 品鑑カードを共有',
      result_saved: 'アーカイブに保存しました',
      result_shared: '共有リンクをコピーしました',
      flavor_tea_label: '現在の茶品',
      flavor_select_market: '対象市場を選択：',
      flavor_btn_copy: '📋 テキストをコピー',
      flavor_btn_switch: '🌏 市場を切替',
      flavor_copied: 'クリップボードにコピーしました',
      flavor_cn_header: '中国風味',
      flavor_target_header: '翻訳',
      tasting_flavor_wheel: '風味ホイール',
      tasting_wheel_center: '風味<br>ホイール',
      tasting_brew_guide: '抽出ガイド',
      tasting_water_temp: '湯温',
      tasting_ratio: '茶葉比率',
      tasting_first_steep: '一煎目',
      tasting_max_steeps: '抽出回数',
      tasting_vessel: '茶器',
      tasting_origin: '産地',
      tasting_brand: '八馬茶業 · 十三代非遺伝承',
      knowledge_search: '茶品種、産地、工芸を検索...',
      knowledge_varieties: '品種探索',
      knowledge_varieties_sub: '六大茶類 · 100+ 品種',
      knowledge_regions: '産地探索',
      knowledge_regions_sub: '核心産地 · テロワール',
      knowledge_craft: '工芸庫',
      knowledge_craft_sub: '製茶工程 · 非遺技術',
      knowledge_heritage: 'ブランド文化',
      knowledge_heritage_sub: '八馬物語 · 十三代伝承',
      knowledge_recent: '最近',
      studio_step1: 'ステップ 1：茶品を選択',
      studio_step2: 'ステップ 2：市場を選択',
      studio_step3: 'ステップ 3：素材タイプを選択（複数可）',
      studio_btn_generate: '✨ 生成',
      studio_results: '生成結果',
      studio_btn_preview: 'プレビュー',
      studio_btn_download: 'ダウンロード',
      settings_data: 'データ管理',
      settings_import_label: 'データインポート',
      settings_import_hint: 'JSONから記録とお気に入りをインポート',
      settings_import_btn: 'ファイル選択',
      settings_import_ok: 'インポート成功',
      settings_import_fail: 'インポート失敗：無効な形式',
      settings_import_only_json: 'JSONファイルのみ対応',
      settings_export_label: 'データエクスポート',
      settings_export_hint: '全記録・お気に入り・設定をエクスポート',
      settings_clear_label: 'キャッシュクリア',
      settings_clear_hint: 'ブラウザの全ローカルデータを消去',
      settings_clear_btn: '全消去',
      settings_clear_confirm: '全データを消去しますか？この操作は取り消せません！',
      settings_no_data: 'エクスポートするデータがありません',
      settings_prefs: '環境設定',
      settings_lang: '言語',
      settings_market: 'デフォルト市場',
      settings_autosave: '自動保存',
      settings_autosave_on: 'オン',
      settings_autosave_off: 'オフ',
      settings_about: 'v1.0 · データはブラウザに保存',
      loading: '読み込み中...',
      error_img: '画像処理に失敗しました。再試行してください',
      home_tagline: 'お茶を撮って、世界に伝えよう',
      home_identify_title: '写真で識別',
      home_identify_desc: '撮影またはアップロードで即座に茶を識別',
      home_flavor_title: '風味翻訳',
      home_flavor_desc: 'ワイン・コーヒーの言葉で中国茶を再理解',
      home_knowledge: '茶文化知識庫',
      home_studio: 'コンテンツ工房',
      home_tasting: '品鑑カード',
      home_settings: '設定',
      home_footer: '八馬茶業 × AI 先鋒未来人材大会',
      home_footer_sub: '十三代非遺伝承 · 中国茶を世界へ'
    }
  },

  // 初始化：从设置读取语言
  init() {
    this.currentLang = Store.getSetting('lang', 'zh');
    this.updateNavLabels();
    this.updateLangSwitch();
  },

  // 获取翻译
  t(key) {
    var dict = this.dict[this.currentLang] || this.dict.zh;
    return dict[key] || this.dict.zh[key] || key;
  },

  // 切换语言
  setLang(lang) {
    this.currentLang = lang;
    Store.saveSetting('lang', lang);
    this.updateNavLabels();
    this.updateLangSwitch();
    router.refresh();
  },

  // 循环切换语言
  cycleLang() {
    var langs = ['zh', 'en', 'ja'];
    var idx = langs.indexOf(this.currentLang);
    if (idx === -1) idx = 0;
    this.setLang(langs[(idx + 1) % langs.length]);
  },

  // 更新底部导航标签
  updateNavLabels() {
    var map = {
      'home': this.t('nav_home'),
      'identify': this.t('nav_identify'),
      'flavor': this.t('nav_translate'),
      'tasting': this.t('nav_tasting'),
      'settings': this.t('nav_settings')
    };
    var items = document.querySelectorAll('.nav-item');
    items.forEach(function(item) {
      var page = item.dataset.page;
      if (map[page]) {
        // 保留 emoji icon，只更新文字
        var icon = item.querySelector('.ni-icon');
        var iconText = icon ? icon.textContent : '';
        item.innerHTML = '';
        if (iconText) {
          var span = document.createElement('span');
          span.className = 'ni-icon';
          span.textContent = iconText;
          item.appendChild(span);
        }
        item.appendChild(document.createTextNode(' ' + map[page]));
      }
    });
  },

  // 更新语言切换按钮
  updateLangSwitch() {
    var btn = document.getElementById('langSwitch');
    if (!btn) return;
    var labels = { zh: '中文', en: 'EN', ja: '日本語' };
    btn.textContent = labels[this.currentLang] || '中文';
  }
};
