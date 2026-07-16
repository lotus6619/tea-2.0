/* ============================================================
   ai.js — AI 茶叶识别服务
   支持 通义千问 / Claude / OpenAI，通过设置页配置
   ============================================================ */
var AIService = {
  // 获取 API 配置
  getConfig: function() {
    return {
      provider: Store.getSetting('ai_provider', 'qwen'),
      apiKey: Store.getSetting('ai_api_key', ''),
      model: Store.getSetting('ai_model', 'qwen-vl-max')
    };
  },

  // 检查是否已配置
  isConfigured: function() {
    var config = this.getConfig();
    return !!config.apiKey;
  },

  // 识别茶叶：传入 base64 图片，返回茶数据
  identify: function(imageDataUrl) {
    var config = this.getConfig();
    if (!config.apiKey) {
      return Promise.reject(new Error('未配置 API Key'));
    }

    if (config.provider === 'qwen') {
      return this._callQwen(imageDataUrl, config);
    } else if (config.provider === 'claude') {
      return this._callClaude(imageDataUrl, config);
    } else {
      return this._callOpenAI(imageDataUrl, config);
    }
  },

  // ===== 通义千问 (DashScope) =====
  _callQwen: function(imageDataUrl, config) {
    var body = JSON.stringify({
      model: config.model || 'qwen-vl-max',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: imageDataUrl } },
          { type: 'text', text: '请识别这张图片中的中国茶。你只需要返回一个 JSON 对象，不要任何额外文字。格式如下：\n\n{\n  "id": "拼音id",\n  "name": "茶名（中文）",\n  "nameEn": "英文名",\n  "category": "茶类（如绿茶/青茶/红茶/黑茶/白茶/黄茶）",\n  "origin": "产地",\n  "craft": "工艺简介",\n  "confidence": 置信度数字(0-100),\n  "flavorTags": ["风味标签1","风味标签2","风味标签3","风味标签4"],\n  "flavorProfile": {"花香":0-5,"果香":0-5,"焙火":0-5,"鲜爽":0-5,"甘甜":0-5,"醇厚":0-5},\n  "brewGuide": {"waterTemp":"水温","ratio":"茶水比","firstSteep":"第一泡时间","maxSteeps":"可冲泡次数","vessel":"建议器具"},\n  "translations": {\n    "us":"英文描述，对比红酒/咖啡体系",\n    "jp":"日文描述",\n    "fr":"法文描述",\n    "uk":"英文描述，对比威士忌体系",\n    "ae":"英文描述，对比中东香料茶体系"\n  }\n}\n\n如果无法识别图片内容，请将 confidence 设为 0 并在 name 中标注"无法识别"。' }
        ]
      }]
    });

    return fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + config.apiKey
      },
      body: body
    }).then(function(res) {
      if (!res.ok) {
        return res.json().then(function(err) {
          throw new Error(err.error ? err.error.message : 'API 请求失败 (' + res.status + ')');
        });
      }
      return res.json();
    }).then(function(data) {
      var text = data.choices[0].message.content;
      return AIService._parseResponse(text);
    });
  },

  // ===== Claude API =====
  _callClaude: function(imageDataUrl, config) {
    var base64 = imageDataUrl.replace(/^data:image\/\w+;base64,/, '');
    var mediaType = imageDataUrl.match(/data:(image\/\w+);/);
    var mimeType = mediaType ? mediaType[1] : 'image/jpeg';

    var body = JSON.stringify({
      model: config.model || 'claude-sonnet-5-20251001',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mimeType,
              data: base64
            }
          },
          {
            type: 'text',
            text: '请识别这张图片中的中国茶。你只需要返回一个 JSON 对象，不要任何额外文字。格式如下：\n\n{\n  "id": "拼音id",\n  "name": "茶名（中文）",\n  "nameEn": "英文名",\n  "category": "茶类（如绿茶/青茶/红茶/黑茶/白茶/黄茶）",\n  "origin": "产地",\n  "craft": "工艺简介",\n  "confidence": 置信度数字(0-100),\n  "flavorTags": ["风味标签1","风味标签2","风味标签3","风味标签4"],\n  "flavorProfile": {"花香":0-5,"果香":0-5,"焙火":0-5,"鲜爽":0-5,"甘甜":0-5,"醇厚":0-5},\n  "brewGuide": {"waterTemp":"水温","ratio":"茶水比","firstSteep":"第一泡时间","maxSteeps":"可冲泡次数","vessel":"建议器具"},\n  "translations": {\n    "us":"英文描述，对比红酒/咖啡体系",\n    "jp":"日文描述",\n    "fr":"法文描述",\n    "uk":"英文描述，对比威士忌体系",\n    "ae":"英文描述，对比中东香料茶体系"\n  }\n}\n\n如果无法识别图片内容，请将 confidence 设为 0 并在 name 中标注"无法识别"。'
          }
        ]
      }]
    });

    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': config.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: body
    }).then(function(res) {
      if (!res.ok) {
        return res.json().then(function(err) {
          throw new Error(err.error ? err.error.message : 'API 请求失败 (' + res.status + ')');
        });
      }
      return res.json();
    }).then(function(data) {
      var text = data.content[0].text;
      return AIService._parseResponse(text);
    });
  },

  // ===== OpenAI API =====
  _callOpenAI: function(imageDataUrl, config) {
    var body = JSON.stringify({
      model: config.model || 'gpt-4o',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: { url: imageDataUrl, detail: 'low' }
          },
          {
            type: 'text',
            text: '请识别这张图片中的中国茶。只返回一个 JSON 对象，不要任何额外文字。格式同上。'
          }
        ]
      }]
    });

    return fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + config.apiKey
      },
      body: body
    }).then(function(res) {
      if (!res.ok) {
        return res.json().then(function(err) {
          throw new Error(err.error ? err.error.message : 'API 请求失败 (' + res.status + ')');
        });
      }
      return res.json();
    }).then(function(data) {
      var text = data.choices[0].message.content;
      return AIService._parseResponse(text);
    });
  },

  // 解析 AI 返回的 JSON
  _parseResponse: function(text) {
    // 尝试提取 JSON（处理可能的 markdown 代码块包裹）
    var jsonStr = text.trim();
    var codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      jsonStr = codeBlockMatch[1].trim();
    }
    var obj = JSON.parse(jsonStr);

    // 确保必要字段存在
    if (!obj.id) obj.id = 'unknown';
    if (!obj.name) obj.name = '未知茶品';
    if (!obj.confidence) obj.confidence = 0;
    if (!obj.flavorTags) obj.flavorTags = [];
    if (!obj.flavorProfile) obj.flavorProfile = {};
    if (!obj.brewGuide) obj.brewGuide = {};
    if (!obj.translations) obj.translations = {};

    return obj;
  }
};
