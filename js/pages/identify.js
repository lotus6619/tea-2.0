/* ============================================================
   pages/identify.js — 拍照识茶页
   ============================================================ */

var currentImageData = null;

function renderIdentify() {
  var t = I18N.t.bind(I18N);
  var recentList = Store.getRecent();
  var recentHTML = '';
  if (recentList.length > 0) {
    recentHTML = recentList.slice(0, 5).map(function(item) {
      return '<div class="recent-item" onclick="router.navigate(\'result\')">' +
        '<span class="ri-icon">' + (item.icon || '🍵') + '</span>' +
        '<span class="ri-name">' + item.name + ' · ' + (item.nameEn || '') + '</span>' +
        '<span class="ri-time">' + Utils.timeAgo(item.timestamp) + '</span>' +
        '</div>';
    }).join('');
  } else {
    recentHTML = '<p style="color:var(--ink-light);font-size:0.78rem;">' + t('identify_empty') + '</p>';
  }

  return `
    <div class="page active">
      <div class="camera-frame" id="cameraFrame">
        <div class="camera-crosshair"></div>
        <div id="cameraPreview" class="camera-hint">
          <span class="cam-icon">📷</span>
          ${t('identify_hint')}
        </div>
      </div>

      <div class="upload-row">
        <button class="btn btn-outline" onclick="document.getElementById('fileInput').click()">
          ${t('identify_btn_album')}
        </button>
        <button class="btn btn-outline" onclick="openCamera()">
          ${t('identify_btn_camera')}
        </button>
        <input type="file" id="fileInput" accept="image/*" capture="environment"
               style="display:none" onchange="handleFileSelect(event)">
      </div>

      <button class="btn btn-primary btn-full" id="identifyBtn" disabled
              onclick="startIdentify()">
        <span class="btn-icon">🔍</span> ${t('identify_btn_start')}
      </button>

      <div class="recent-section">
        <div class="section-label">── ${t('identify_recent')} ──</div>
        <div id="recentList">${recentHTML}</div>
      </div>
    </div>
  `;
}

async function handleFileSelect(event) {
  var file = event.target.files[0];
  if (!file) return;
  await processSelectedImage(file);
}

async function processSelectedImage(file) {
  try {
    var result = await Utils.compressImage(file, 800);
    currentImageData = result.dataUrl;
    showImagePreview(result.dataUrl);
    document.getElementById('identifyBtn').disabled = false;
  } catch (err) {
    Utils.showToast(I18N.t('error_img'), 'error');
    console.error(err);
  }
}

function showImagePreview(dataUrl) {
  var preview = document.getElementById('cameraPreview');
  if (preview) {
    preview.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg);" alt="">';
  }
}

function openCamera() {
  var input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.capture = 'environment';
  input.onchange = function(e) { handleFileSelect(e); };
  input.click();
}

function startIdentify() {
  if (!currentImageData) return;
  sessionStorage.setItem('currentTeaImage', currentImageData);
  router.navigate('result');
}
