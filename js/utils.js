/* ============================================================
   utils.js — 通用工具函数
   ============================================================ */
const Utils = {
  // ===== Toast 提示 =====
  _toastTimer: null,
  showToast(message, type) {
    type = type || 'info';
    // 移除旧 toast
    var old = document.querySelector('.toast');
    if (old) { old.classList.add('toast-out'); setTimeout(function() { if (old.parentNode) old.remove(); }, 300); }
    clearTimeout(this._toastTimer);

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = message;
    document.body.appendChild(toast);

    // 入场动画
    requestAnimationFrame(function() { toast.classList.add('toast-in'); });

    this._toastTimer = setTimeout(function() {
      toast.classList.add('toast-out');
      setTimeout(function() { if (toast.parentNode) toast.remove(); }, 300);
    }, 2000);
  },

  // ===== Loading =====
  showLoading(containerId) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '<div class="loading-spinner"><div class="tea-loader">🍵</div><p class="loading-text">' + (typeof I18N !== 'undefined' ? I18N.t('loading') : '加载中...') + '</p></div>';
  },

  // ===== 空状态 =====
  showEmpty(containerId, icon, text) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '<div class="empty-state"><span class="empty-icon">' + (icon || '📭') + '</span><p class="empty-text">' + (text || '暂无数据') + '</p></div>';
  },

  // 压缩图片到指定最大宽度
  compressImage(file, maxWidth) {
    maxWidth = maxWidth || 800;
    return new Promise(function(resolve, reject) {
      var reader = new FileReader();
      reader.onload = function(e) {
        var img = new Image();
        img.onload = function() {
          var canvas = document.createElement('canvas');
          var width = img.width, height = img.height;
          if (width > maxWidth) {
            height = (maxWidth / width) * height;
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(function(blob) {
            resolve({ blob: blob, dataUrl: canvas.toDataURL('image/jpeg', 0.85), width: width, height: height });
          }, 'image/jpeg', 0.85);
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  // 格式化时间戳为相对时间
  timeAgo(timestamp) {
    var diff = Date.now() - timestamp;
    var mins = Math.floor(diff / 60000);
    if (mins < 1) return '刚刚';
    if (mins < 60) return mins + '分钟前';
    var hours = Math.floor(mins / 60);
    if (hours < 24) return hours + '小时前';
    var days = Math.floor(hours / 24);
    if (days < 7) return days + '天前';
    return '更早';
  }
};
