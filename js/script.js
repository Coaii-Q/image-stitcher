const fileInput = document.querySelector("#file-input");
const uploadButton = document.querySelector("#upload-button");
const imageList = document.querySelector("#image-list");
const imageCount = document.querySelector("#image-count");
const canvas = document.querySelector("#preview-canvas");
const ctx = canvas.getContext("2d");
const canvasEmpty = document.querySelector("#canvas-empty");
const qualityPreview = document.querySelector("#quality-preview");
const previewSize = document.querySelector("#preview-size");
const exportButton = document.querySelector("#export-button");
const layoutButtons = document.querySelectorAll(".layout-button");

// 管理 / 清空
const manageButton = document.querySelector("#manage-button");
const clearAllButton = document.querySelector("#clear-all-button");
const manageDialog = document.querySelector("#manage-dialog");
const manageGrid = document.querySelector("#manage-grid");
const manageCount = document.querySelector("#manage-count");
const manageClose = document.querySelector("#manage-close");
const manageDone = document.querySelector("#manage-done");
const manageClear = document.querySelector("#manage-clear");
const clearConfirmDialog = document.querySelector("#clear-confirm-dialog");
const clearConfirmText = document.querySelector("#clear-confirm-text");
const clearConfirmSkip = document.querySelector("#clear-confirm-skip");
const clearConfirmCancel = document.querySelector("#clear-confirm-cancel");
const clearConfirmOk = document.querySelector("#clear-confirm-ok");
const clearConfirmEnabled = document.querySelector("#clear-confirm-enabled");
const persistEnabledInput = document.querySelector("#persist-enabled");
const langToggle = document.querySelector("#lang-toggle");
const langToggleText = document.querySelector("#lang-toggle-text");
// Toast / 灯箱 loading
const toastEl = document.querySelector("#toast");
const lightboxLoading = document.querySelector("#lightbox-loading");

// 设置控件
const gapRange = document.querySelector("#gap-range");
const gapValue = document.querySelector("#gap-value");
const baseSizeInput = document.querySelector("#base-size");
const cellWidthInput = document.querySelector("#cell-width");
const cellHeightInput = document.querySelector("#cell-height");
const gridColumnsInput = document.querySelector("#grid-columns");
const ratioSelect = document.querySelector("#ratio-select");
const customRatioRow = document.querySelector("#custom-ratio-row");
const customRatioWInput = document.querySelector("#custom-ratio-w");
const customRatioHInput = document.querySelector("#custom-ratio-h");
const fitSelect = document.querySelector("#fit-select");
const bgColorInput = document.querySelector("#bg-color");
const bgAlphaRange = document.querySelector("#bg-alpha");
const bgAlphaValue = document.querySelector("#bg-alpha-value");
const exportSplit = document.querySelector("#export-split");
const exportMenuToggle = document.querySelector("#export-menu-toggle");
const exportMenu = document.querySelector("#export-menu");
const exportFormatOptions = document.querySelectorAll(".export-format-option");
const exportQualityRange = document.querySelector("#export-quality");
const exportQualityValue = document.querySelector("#export-quality-value");
const exportQualityWrap = document.querySelector("#export-quality-wrap");
const exportNote = document.querySelector("#export-note");
const imgAlphaRange = document.querySelector("#img-alpha");
const imgAlphaValue = document.querySelector("#img-alpha-value");

// 图片选择器
const pickerDialog = document.querySelector("#picker-dialog");
const pickerGrid = document.querySelector("#picker-grid");
const pickerCount = document.querySelector("#picker-count");
const pickerClose = document.querySelector("#picker-close");
const pickerCancel = document.querySelector("#picker-cancel");
const pickerConfirm = document.querySelector("#picker-confirm");
const selectAllButton = document.querySelector("#select-all");
const pickerClearButton = document.querySelector("#picker-clear");

// ==============================
// 多语言
// ==============================

const LANG_KEY = "image-stitcher-lang";

const I18N = {
  zh: {
    title: "Image Stitcher",
    subtitle: "简单、快速的图片拼接工具",
    download: "下载工具",
    download_title: "下载单文件离线版",
    theme_aria: "切换主题",
    lang_toggle_title: "切换语言",

    images: "图片",
    add_images: "+ 添加图片",
    manage: "管理",
    clear: "清空",
    drag_hint: "拖拽缩略图可排序",
    empty_images: "还没有图片",

    preview: "预览",
    waiting: "等待图片",
    export_options: "导出选项",
    export_format: "导出格式",
    quality: "质量",
    jpeg_note: "JPEG 不支持透明，透明区域会用背景色铺底。",
    empty_preview: "添加图片后，这里会显示拼接结果。",
    crop_hint: "点击查看完整预览图",
    pull_hint: "下拉复位预览",
    pull_release: "松开复位预览",
    pull_done: "预览已复位",

    layout: "布局",
    horizontal: "横向",
    vertical: "纵向",
    grid: "网格",
    gap: "间距",
    base_size: "基准边长",
    grid_columns: "网格列数",
    unit_cols: "列",
    cell_width: "宽度",
    cell_height: "高度",

    appearance: "外观",
    ratio: "比例",
    ratio_original: "原比例",
    ratio_1_1: "1:1",
    ratio_3_4: "3:4",
    ratio_4_3: "4:3",
    ratio_9_16: "9:16",
    ratio_16_9: "16:9",
    ratio_custom: "自定义",
    custom_ratio_label: "自定义比例（宽 : 高）",

    fit: "适配方式",
    fit_contain: "适应（完整显示）",
    fit_stretch: "拉伸",
    fit_cover: "填充（裁剪）",

    bg_color: "背景色",
    bg_alpha: "背景透明度",
    img_alpha: "图片透明度",
    clear_confirm_setting: "清空全部时提醒",

    cache: "记忆缓存",
    persist_setting: "记住上次图片和设置",
    persist_note: "开启后仅保存在本地，关闭后自动清除缓存",

    footer: "图片在本地浏览器处理，不会上传到服务器。",

    picker_title: "选择图片",
    picker_selected_count: "已选择 {n} 张",
    select_all: "全选",
    picker_clear: "清空选择",
    picker_hint: "点击图片选择排序，Ctrl / Shift 多选",
    cancel: "取消",
    confirm_select: "确认选择",

    lightbox_fit: "适应窗口",
    lightbox_actual: "原始尺寸",
    generating: "生成中…",
    preview_default: "预览",
    preview_title: "拼接结果预览",

    manage_title: "图片管理",
    manage_hint: "这里会暂存所有图片",
    clear_all: "清空全部",
    done: "完成",
    manage_count_all: "共 {n} 张",
    manage_count_partial: "共 {n} 张 · 已选 {m} 张",

    clear_confirm_title: "清空全部图片？",
    clear_confirm_text_n: "将移除 {n} 张图片，操作不可撤销。",
    no_more_remind: "不再提醒",
    confirm_clear: "确认清空",

    reading: "读取中…",
    failed_files: "有 {n} 个文件无法读取，已跳过",
    count_n: "{n} 张",
    count_partial: "{a} / {b} 张",
    no_selected_images: "没有选中的图片",
    no_selected_preview: "没有选中的图片，在管理里点选图片。",
    no_selected_size: "没有选中",
    scaled_note: "（已自动缩小）",

    exporting: "导出中…",
    export_button: "导出 {fmt}",
    export_fail: "导出失败：画布尺寸过大，请减少图片数量或调小尺寸",
    preview_fail: "生成预览失败：画布尺寸过大",

    theme_auto: "跟随系统",
    theme_light: "浅色",
    theme_dark: "深色",
    theme_title: "主题：{name}",
    theme_current_dark: "（当前深色）",
    theme_current_light: "（当前浅色）",

    sample_name: "示例 {n}",
    delete: "删除",
  },
  en: {
    title: "Image Stitcher",
    subtitle: "Simple, fast image stitching tool",
    download: "Download App",
    download_title: "Download single-file offline version",
    theme_aria: "Toggle theme",
    lang_toggle_title: "Switch language",

    images: "Images",
    add_images: "+ Add Images",
    manage: "Manage",
    clear: "Clear",
    drag_hint: "Drag thumbnails to reorder",
    empty_images: "No images yet",

    preview: "Preview",
    waiting: "Waiting for images",
    export_options: "Export options",
    export_format: "Export format",
    quality: "Quality",
    jpeg_note: "JPEG does not support transparency; transparent areas will be filled with the background color.",
    empty_preview: "Stitched result will appear here after adding images.",
    crop_hint: "Click to view full preview",
    pull_hint: "Pull down to reset preview",
    pull_release: "Release to reset preview",
    pull_done: "Preview reset",

    layout: "Layout",
    horizontal: "Horizontal",
    vertical: "Vertical",
    grid: "Grid",
    gap: "Gap",
    base_size: "Base Size",
    grid_columns: "Grid Columns",
    unit_cols: "cols",
    cell_width: "Width",
    cell_height: "Height",

    appearance: "Appearance",
    ratio: "Ratio",
    ratio_original: "Original",
    ratio_1_1: "1:1",
    ratio_3_4: "3:4",
    ratio_4_3: "4:3",
    ratio_9_16: "9:16",
    ratio_16_9: "16:9",
    ratio_custom: "Custom",
    custom_ratio_label: "Custom ratio (W : H)",

    fit: "Fit",
    fit_contain: "Contain (Full image)",
    fit_stretch: "Stretch",
    fit_cover: "Cover (Crop)",

    bg_color: "Background",
    bg_alpha: "BG Transparency",
    img_alpha: "Image Transparency",
    clear_confirm_setting: "Confirm before clearing",

    cache: "Memory Cache",
    persist_setting: "Remember images and settings",
    persist_note: "Stored locally only. Cleared when turned off.",

    footer: "Images are processed locally in your browser and never uploaded.",

    picker_title: "Select Images",
    picker_selected_count: "{n} selected",
    select_all: "Select All",
    picker_clear: "Clear Selection",
    picker_hint: "Click to select & order, Ctrl / Shift for multi-select",
    cancel: "Cancel",
    confirm_select: "Confirm",

    lightbox_fit: "Fit to Window",
    lightbox_actual: "Actual Size",
    generating: "Generating...",
    preview_default: "Preview",
    preview_title: "Stitched Preview",

    manage_title: "Manage Images",
    manage_hint: "All imported images are shown here",
    clear_all: "Clear All",
    done: "Done",
    manage_count_all: "{n} total",
    manage_count_partial: "{n} total · {m} selected",

    clear_confirm_title: "Clear all images?",
    clear_confirm_text_n: "This will remove {n} image(s). This cannot be undone.",
    no_more_remind: "Don't ask again",
    confirm_clear: "Confirm Clear",

    reading: "Reading...",
    failed_files: "{n} file(s) could not be read and were skipped",
    count_n: "{n} image(s)",
    count_partial: "{a} / {b}",
    no_selected_images: "No images selected",
    no_selected_preview: "No images selected. Pick images in Manage.",
    no_selected_size: "None selected",
    scaled_note: " (auto-scaled)",

    exporting: "Exporting...",
    export_button: "Export {fmt}",
    export_fail: "Export failed: canvas is too large. Reduce image count or dimensions.",
    preview_fail: "Preview failed: canvas is too large.",

    theme_auto: "System",
    theme_light: "Light",
    theme_dark: "Dark",
    theme_title: "Theme: {name}",
    theme_current_dark: " (currently dark)",
    theme_current_light: " (currently light)",

    sample_name: "Sample {n}",
    delete: "Delete",
  },
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // 忽略
  }

  const browserLang = (navigator.language || "").toLowerCase();
  return browserLang.startsWith("zh") ? "zh" : "en";
}

let currentLang = getInitialLang();

function t(key, params) {
  const dict = I18N[currentLang] || I18N.zh;
  let text = dict[key] ?? I18N.zh[key] ?? key;

  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }

  return text;
}

function applyLanguage() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title = t("title");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  if (langToggleText) {
    langToggleText.textContent = currentLang === "zh" ? "EN" : "中";
  }

  updateRatioOptions();
  updateExportUI();
  applyTheme();
  render();

  if (pickerDialog.open) renderPicker();
  if (manageDialog.open) renderManage();

  if (options.exportFormat !== "png" && getActiveImages().length > 0) {
    scheduleQualityPreview();
  }
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";

    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch {
      // 忽略
    }

    applyLanguage();
  });
}

// 正式导入的图片
let images = [];
let selectedOrderIds = [];
let mode = "horizontal";
let nextId = 0;

// 示例图片：assets/examples/ 里的图片会自动加载
const exampleModules = import.meta.glob(
  "../assets/examples/*.{png,jpg,jpeg,webp,gif,avif,svg}",
  { eager: true, query: "?url", import: "default" }
);

const exampleUrls = Object.values(exampleModules);

// 临时选择的图片
let candidates = [];
let selectionOrder = [];
let lastClickedIndex = null;

// 拖拽排序
let dragId = null;

// 触摸拖拽排序
const touchDrag = {
  pendingId: null,
  pendingItem: null,
  touchId: null,
  timer: null,
  active: false,
  dragId: null,
  sourceItem: null,
  ghost: null,
  placeholder: null,
  offsetX: 0,
  offsetY: 0,
  startX: 0,
  startY: 0,
};

let suppressImageListClickUntil = 0;

// 导出状态
let isExporting = false;

// 拼接参数
const options = {
  gap: 0,
  baseSize: 800,
  cellWidth: 400,
  cellHeight: 400,
  gridColumns: 3,
  ratio: "original",
  customRatioW: 16,
  customRatioH: 9,
  fit: "contain",
  bgColor: "#ffffff",
  bgAlpha: 1,
  imgAlpha: 1,
  exportFormat: "png",
  exportQuality: 0.92,
};

// 数值范围集中定义：输入事件与缓存恢复共用，避免两处上下限漂移。
// 与 index.html 中控件 min/max 保持一致（bgAlpha/imgAlpha 内部存 0~1）。
const LIMITS = {
  gap: [0, 80],
  baseSize: [100, 4000],
  cellWidth: [80, 2000],
  cellHeight: [80, 2000],
  gridColumns: [1, 10],
  customRatio: [0.1, 100],
  alpha: [0, 1],
  exportQuality: [0.5, 1],
};

function clamp(value, [min, max]) {
  return Math.min(max, Math.max(min, value));
}

// Canvas 安全上限
const MAX_CANVAS_SIDE = 16384;
const MAX_CANVAS_AREA = 64_000_000;

// ==============================
// Toast 通知
// ==============================

let toastTimer = null;

function showToast(message, duration = 3000) {
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.classList.add("visible");

  if (toastTimer) clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    hideToast();
  }, duration);
}

function hideToast() {
  if (!toastEl) return;

  toastEl.classList.remove("visible");

  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
}

if (toastEl) {
  toastEl.addEventListener("click", hideToast);
}

// ==============================
// 打开系统文件选择器
// ==============================

uploadButton.addEventListener("click", () => {
  fileInput.click();
});


// ==============================
// 读取图片并打开网页选择器
// ==============================

fileInput.addEventListener("change", async (event) => {
  const files = Array.from(event.target.files);

  fileInput.value = "";

  if (files.length === 0) return;

  candidates = [];
  selectionOrder = [];
  lastClickedIndex = null;

  uploadButton.disabled = true;
  uploadButton.textContent = t("reading");

  try {
    let failedCount = 0;

    const results = await Promise.all(
      files.map(async (file) => {
        if (!file.type.startsWith("image/")) {
          failedCount += 1;
          return null;
        }

        const url = URL.createObjectURL(file);
        const img = new Image();

        img.src = url;

        try {
          await img.decode();
          return { file, url, img };
        } catch {
          URL.revokeObjectURL(url);
          failedCount += 1;
          return null;
        }
      })
    );

    candidates = results.filter(Boolean);
    selectionOrder = candidates.map((_, index) => index);

    if (failedCount > 0) {
      showToast(t("failed_files", { n: failedCount }), 3500);
    }

    if (candidates.length === 0) return;

    renderPicker();
    pickerDialog.showModal();
  } finally {
    uploadButton.disabled = false;
    uploadButton.textContent = t("add_images");
  }
});


// ==============================
// 绘制网页图片选择器
// ==============================

function renderPicker() {
  pickerGrid.innerHTML = "";

  pickerCount.textContent = t("picker_selected_count", {
    n: selectionOrder.length,
  });
  pickerConfirm.disabled = selectionOrder.length === 0;

  candidates.forEach((candidate, index) => {
    const number = selectionOrder.indexOf(index) + 1;
    const selected = number > 0;

    const item = document.createElement("button");
    item.type = "button";
    item.className = "picker-item";
    item.dataset.index = index;
    item.title = candidate.file.name;
    item.setAttribute("aria-pressed", String(selected));

    if (selected) {
      item.classList.add("selected");
    }

    const thumbnail = document.createElement("img");
    thumbnail.src = candidate.url;
    thumbnail.alt = candidate.file.name;

    item.appendChild(thumbnail);

    if (selected) {
      const badge = document.createElement("span");
      badge.className = "selection-number";
      badge.textContent = number;

      item.appendChild(badge);
    }

    pickerGrid.appendChild(item);
  });
}


// ==============================
// 点击图片：选择或取消选择
// ==============================

pickerGrid.addEventListener("click", (event) => {
  const item = event.target.closest(".picker-item");
  if (!item) return;

  const index = Number(item.dataset.index);

  if (event.shiftKey && lastClickedIndex !== null) {
    const start = Math.min(lastClickedIndex, index);
    const end = Math.max(lastClickedIndex, index);

    for (let i = start; i <= end; i++) {
      if (!selectionOrder.includes(i)) {
        selectionOrder.push(i);
      }
    }
  } else {
    const position = selectionOrder.indexOf(index);

    if (position === -1) {
      selectionOrder.push(index);
    } else {
      selectionOrder.splice(position, 1);
    }
  }

  lastClickedIndex = index;
  renderPicker();
});


// ==============================
// 全选和清空
// ==============================

selectAllButton.addEventListener("click", () => {
  selectionOrder = candidates.map((_, index) => index);
  lastClickedIndex = null;
  renderPicker();
});

pickerClearButton.addEventListener("click", () => {
  selectionOrder = [];
  lastClickedIndex = null;
  renderPicker();
});


// ==============================
// 取消选择和清理临时图片
// ==============================

function closePicker() {
  if (pickerDialog.open) {
    pickerDialog.close();
  }

  candidates.forEach((candidate) => {
    URL.revokeObjectURL(candidate.url);
  });

  candidates = [];
  selectionOrder = [];
  lastClickedIndex = null;
}

pickerClose.addEventListener("click", closePicker);
pickerCancel.addEventListener("click", closePicker);

pickerDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePicker();
});


// ==============================
// 确认选择，正式导入图片
// ==============================

pickerConfirm.addEventListener("click", () => {
  const selectedCandidates = new Set(selectionOrder);

  // 用户确认导入真实图片时，自动移除示例
  removeExampleImages();

  selectionOrder.forEach((index) => {
    const candidate = candidates[index];
    const id = nextId++;

    images.push({
      id,
      file: candidate.file,
      url: candidate.url,
      img: candidate.img,
      selected: true,
    });

    selectedOrderIds.push(id);
  });

  candidates.forEach((candidate, index) => {
    if (!selectedCandidates.has(index)) {
      URL.revokeObjectURL(candidate.url);
    }
  });

  candidates = [];
  selectionOrder = [];
  lastClickedIndex = null;

  pickerDialog.close();
  render();
});


// ==============================
// 布局切换
// ==============================

layoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    document.body.dataset.mode = mode;

    layoutButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    updateRatioOptions();
    drawCanvas();
    schedulePersistSave();
  });
});

// ==============================
// 比例选项（按布局模式）
// ==============================

const RATIO_OPTIONS_BY_MODE = {
  horizontal: [
    ["original", "ratio_original"],
    ["1:1", "ratio_1_1"],
    ["3:4", "ratio_3_4"],
    ["9:16", "ratio_9_16"],
    ["custom", "ratio_custom"],
  ],
  vertical: [
    ["original", "ratio_original"],
    ["1:1", "ratio_1_1"],
    ["4:3", "ratio_4_3"],
    ["16:9", "ratio_16_9"],
    ["custom", "ratio_custom"],
  ],
  grid: [
    ["original", "ratio_original"],
    ["1:1", "ratio_1_1"],
    ["4:3", "ratio_4_3"],
    ["3:4", "ratio_3_4"],
    ["16:9", "ratio_16_9"],
    ["9:16", "ratio_9_16"],
    ["custom", "ratio_custom"],
  ],
};

function updateCustomRatioRow() {
  const isCustom = options.ratio === "custom";

  if (customRatioRow) {
    customRatioRow.hidden = !isCustom;
  }

  if (customRatioWInput) {
    customRatioWInput.value = options.customRatioW;
  }

  if (customRatioHInput) {
    customRatioHInput.value = options.customRatioH;
  }
}

function updateRatioOptions() {
  const list =
    RATIO_OPTIONS_BY_MODE[mode] || RATIO_OPTIONS_BY_MODE.horizontal;
  const allowed = list.map(([value]) => value);

  if (!allowed.includes(options.ratio)) {
    options.ratio = "original";
  }

  ratioSelect.innerHTML = "";

  list.forEach(([value, labelKey]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = t(labelKey);
    ratioSelect.appendChild(option);
  });

  ratioSelect.value = options.ratio;
  updateCustomRatioRow();
}

// ==============================
// 设置控件
// ==============================

function syncSettingsUI() {
  document.body.dataset.mode = mode;

  gapRange.value = options.gap;
  gapValue.textContent = `${options.gap} px`;

  baseSizeInput.value = options.baseSize;
  cellWidthInput.value = options.cellWidth;
  cellHeightInput.value = options.cellHeight;
  gridColumnsInput.value = options.gridColumns;

  updateRatioOptions();
  fitSelect.value = options.fit;

  bgColorInput.value = options.bgColor;
  bgAlphaRange.value = Math.round((1 - options.bgAlpha) * 100);
  bgAlphaValue.textContent = `${bgAlphaRange.value}%`;

  imgAlphaRange.value = Math.round((1 - options.imgAlpha) * 100);
  imgAlphaValue.textContent = `${imgAlphaRange.value}%`;

  exportQualityRange.value = Math.round(options.exportQuality * 100);
  exportQualityValue.textContent = `${exportQualityRange.value}%`;

  clearConfirmEnabled.checked = isClearConfirmEnabled();
  persistEnabledInput.checked = isPersistEnabled();

  setupExportFormatSupport();
  updateExportUI();
}

gapRange.addEventListener("input", () => {
  options.gap = Number(gapRange.value) || 0;
  gapValue.textContent = `${options.gap} px`;
  scheduleDraw();
});

baseSizeInput.addEventListener("input", () => {
  if (baseSizeInput.value === "") return;

  const value = Number(baseSizeInput.value);
  if (!Number.isFinite(value)) return;

  options.baseSize = clamp(value, LIMITS.baseSize);
  scheduleDraw();
});

baseSizeInput.addEventListener("change", () => {
  baseSizeInput.value = options.baseSize;
});

cellWidthInput.addEventListener("input", () => {
  if (cellWidthInput.value === "") return;

  const value = Number(cellWidthInput.value);
  if (!Number.isFinite(value)) return;

  options.cellWidth = clamp(value, LIMITS.cellWidth);
  scheduleDraw();
});

cellWidthInput.addEventListener("change", () => {
  cellWidthInput.value = options.cellWidth;
});

cellHeightInput.addEventListener("input", () => {
  if (cellHeightInput.value === "") return;

  const value = Number(cellHeightInput.value);
  if (!Number.isFinite(value)) return;

  options.cellHeight = clamp(value, LIMITS.cellHeight);
  scheduleDraw();
});

cellHeightInput.addEventListener("change", () => {
  cellHeightInput.value = options.cellHeight;
});

gridColumnsInput.addEventListener("input", () => {
  if (gridColumnsInput.value === "") return;

  const value = Number(gridColumnsInput.value);
  if (!Number.isFinite(value)) return;

  options.gridColumns = clamp(Math.round(value), LIMITS.gridColumns);
  scheduleDraw();
});

gridColumnsInput.addEventListener("change", () => {
  gridColumnsInput.value = options.gridColumns;
});

function updateGridCellHeightFromRatio() {
  if (mode !== "grid" || options.ratio === "original") return;

  const ratio = parseRatio(options.ratio);
  if (!ratio) return;

  options.cellHeight = clamp(
    Math.round(options.cellWidth / ratio),
    LIMITS.cellHeight
  );

  if (cellHeightInput) {
    cellHeightInput.value = options.cellHeight;
  }
}

ratioSelect.addEventListener("change", () => {
  options.ratio = ratioSelect.value;
  updateCustomRatioRow();
  updateGridCellHeightFromRatio();
  drawCanvas();
  schedulePersistSave();
});

fitSelect.addEventListener("change", () => {
  options.fit = fitSelect.value;
  drawCanvas();
});

if (customRatioWInput) {
  customRatioWInput.addEventListener("input", () => {
    if (customRatioWInput.value === "") return;

    const value = Number(customRatioWInput.value);
    if (!Number.isFinite(value)) return;

    options.customRatioW = clamp(value, LIMITS.customRatio);
    updateGridCellHeightFromRatio();
    scheduleDraw();
    schedulePersistSave();
  });

  customRatioWInput.addEventListener("change", () => {
    customRatioWInput.value = options.customRatioW;
  });
}

if (customRatioHInput) {
  customRatioHInput.addEventListener("input", () => {
    if (customRatioHInput.value === "") return;

    const value = Number(customRatioHInput.value);
    if (!Number.isFinite(value)) return;

    options.customRatioH = clamp(value, LIMITS.customRatio);
    updateGridCellHeightFromRatio();
    scheduleDraw();
    schedulePersistSave();
  });

  customRatioHInput.addEventListener("change", () => {
    customRatioHInput.value = options.customRatioH;
  });
}

bgColorInput.addEventListener("input", () => {
  options.bgColor = bgColorInput.value;
  scheduleDraw();
});

let qualityPreviewUrl = null;
let qualityPreviewTimer = null;
let qualityPreviewSeq = 0;

function clearQualityPreview() {
  if (qualityPreviewTimer) {
    clearTimeout(qualityPreviewTimer);
    qualityPreviewTimer = null;
  }

  qualityPreviewSeq += 1;

  if (qualityPreviewUrl) {
    URL.revokeObjectURL(qualityPreviewUrl);
    qualityPreviewUrl = null;
  }

  if (qualityPreview) {
    qualityPreview.classList.remove("visible");
    qualityPreview.removeAttribute("src");
  }
}

// 质量预览只需要小图，编码成本与主画布尺寸无关
const PREVIEW_MAX_SIDE = 1280;

function buildQualityPreviewSource(format) {
  const mimeMap = {
    png: "image/png",
    jpeg: "image/jpeg",
    webp: "image/webp",
  };
  const mime = mimeMap[format] || "image/png";
  const scale = Math.min(
    1,
    PREVIEW_MAX_SIDE / Math.max(canvas.width, canvas.height)
  );

  const temp = document.createElement("canvas");
  temp.width = Math.max(1, Math.round(canvas.width * scale));
  temp.height = Math.max(1, Math.round(canvas.height * scale));

  const tctx = temp.getContext("2d");
  if (format === "jpeg") {
    tctx.fillStyle = options.bgColor || "#ffffff";
    tctx.fillRect(0, 0, temp.width, temp.height);
  }
  tctx.drawImage(canvas, 0, 0, temp.width, temp.height);

  return { source: temp, mime };
}

function renderQualityPreview() {
  const format = options.exportFormat;

  if (
    format === "png" ||
    getActiveImages().length === 0 ||
    canvas.width === 0 ||
    canvas.height === 0
  ) {
    clearQualityPreview();
    return;
  }

  const seq = ++qualityPreviewSeq;
  const { source, mime } = buildQualityPreviewSource(format);

  source.toBlob(
    (blob) => {
      if (seq !== qualityPreviewSeq) return;

      if (!blob) {
        clearQualityPreview();
        return;
      }

      if (qualityPreviewUrl) {
        URL.revokeObjectURL(qualityPreviewUrl);
      }

      qualityPreviewUrl = URL.createObjectURL(blob);

      if (qualityPreview) {
        qualityPreview.src = qualityPreviewUrl;
        qualityPreview.style.width = canvas.style.width;
        qualityPreview.style.height = canvas.style.height;
        qualityPreview.classList.add("visible");
      }
    },
    mime,
    options.exportQuality
  );
}

function scheduleQualityPreview() {
  if (options.exportFormat === "png") {
    clearQualityPreview();
    return;
  }

  if (qualityPreviewTimer) {
    clearTimeout(qualityPreviewTimer);
  }

  qualityPreviewTimer = setTimeout(() => {
    qualityPreviewTimer = null;
    renderQualityPreview();
  }, 250);
}

const mimeSupportCache = new Map();

function canExportMime(mime) {
  if (mimeSupportCache.has(mime)) return mimeSupportCache.get(mime);

  const testCanvas = document.createElement("canvas");
  testCanvas.width = 1;
  testCanvas.height = 1;
  const supported = testCanvas.toDataURL(mime).startsWith(`data:${mime}`);

  mimeSupportCache.set(mime, supported);
  return supported;
}

function setupExportFormatSupport() {
  const webpOption = exportMenu.querySelector(
    '.export-format-option[data-format="webp"]'
  );

  if (webpOption && !canExportMime("image/webp")) {
    webpOption.disabled = true;

    if (options.exportFormat === "webp") {
      options.exportFormat = "png";
    }
  }
}

function updateExportUI() {
  const labels = { png: "PNG", jpeg: "JPEG", webp: "WebP" };

  if (!isExporting) {
    exportButton.textContent = t("export_button", {
      fmt: labels[options.exportFormat] || "PNG",
    });
  }

  exportMenuToggle.disabled = exportButton.disabled;

  exportFormatOptions.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.format === options.exportFormat);
  });

  const isPng = options.exportFormat === "png";
  if (exportQualityWrap) exportQualityWrap.hidden = isPng;
  if (exportNote) exportNote.hidden = options.exportFormat !== "jpeg";
}

function toggleExportMenu(force) {
  const open = typeof force === "boolean" ? force : exportMenu.hidden;

  exportMenu.hidden = !open;
  exportMenuToggle.setAttribute("aria-expanded", String(open));
}

exportMenuToggle.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleExportMenu();
});

exportFormatOptions.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;

    options.exportFormat = btn.dataset.format;
    updateExportUI();
    schedulePersistSave();

    if (options.exportFormat === "png") {
      clearQualityPreview();
    } else {
      scheduleQualityPreview();
    }
  });
});

exportQualityRange.addEventListener("input", () => {
  options.exportQuality = Number(exportQualityRange.value) / 100;
  exportQualityValue.textContent = `${exportQualityRange.value}%`;
  scheduleQualityPreview();
  schedulePersistSave();
});

document.addEventListener("click", (event) => {
  if (exportMenu.hidden) return;
  if (exportSplit.contains(event.target)) return;
  toggleExportMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !exportMenu.hidden) {
    toggleExportMenu(false);
  }
});

bgAlphaRange.addEventListener("input", () => {
  options.bgAlpha = 1 - Number(bgAlphaRange.value) / 100;
  bgAlphaValue.textContent = `${bgAlphaRange.value}%`;
  scheduleDraw();
});

imgAlphaRange.addEventListener("input", () => {
  options.imgAlpha = 1 - Number(imgAlphaRange.value) / 100;
  imgAlphaValue.textContent = `${imgAlphaRange.value}%`;
  scheduleDraw();
});


// ==============================
// 图片条：删除、拖拽排序
// ==============================

imageList.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (button) {
    const item = button.closest(".image-item");
    if (!item) return;

    const index = images.findIndex(
      (image) => image.id === Number(item.dataset.id)
    );

    if (index === -1) return;

    if (button.dataset.action === "delete") {
      const id = images[index].id;
      URL.revokeObjectURL(images[index].url);
      images.splice(index, 1);
      selectedOrderIds = selectedOrderIds.filter((item) => item !== id);
      render();
    }
    return;
  }

  if (Date.now() < suppressImageListClickUntil) return;

  const item = event.target.closest(".image-item");
  if (!item) return;

  const id = Number(item.dataset.id);
  const image = images.find((img) => img.id === id);

  if (image) {
    openLightbox(image.url, getImageName(image), false);
  }
});

function reorderSelectedIds(movedId, targetId, insertAfter) {
  if (movedId === targetId) return false;

  const fromIndex = selectedOrderIds.indexOf(movedId);
  if (fromIndex === -1) return false;

  const [removedId] = selectedOrderIds.splice(fromIndex, 1);

  let insertIndex = selectedOrderIds.indexOf(targetId);
  if (insertIndex === -1) insertIndex = selectedOrderIds.length;
  if (insertAfter) insertIndex += 1;

  selectedOrderIds.splice(insertIndex, 0, removedId);
  return true;
}

// 键盘排序：Alt + 方向键把当前项在选中序列里前后移动一位。
// 缩略图条与管理弹窗共用，命中方向键即拦截浏览器前进/后退。
function handleReorderKey(event, container, itemSelector) {
  if (!event.altKey) return;

  const isRow = getComputedStyle(container).flexDirection === "row";
  const prevKey = isRow ? "ArrowLeft" : "ArrowUp";
  const nextKey = isRow ? "ArrowRight" : "ArrowDown";

  if (event.key !== prevKey && event.key !== nextKey) return;

  const item = event.target.closest(itemSelector);
  if (!item || event.target !== item) return;

  // Alt+←/→ 是浏览器前进/后退：只要焦点在图片项上就拦截，
  // 即使已在边界、无法移动，也不能让它触发导航
  event.preventDefault();

  const id = Number(item.dataset.id);
  const index = selectedOrderIds.indexOf(id);
  const direction = event.key === nextKey ? 1 : -1;
  const targetIndex = index + direction;

  if (index === -1 || targetIndex < 0 || targetIndex >= selectedOrderIds.length) {
    return;
  }

  const targetId = selectedOrderIds[targetIndex];
  if (reorderSelectedIds(id, targetId, direction > 0)) {
    render();
    // render 会重建节点，把焦点还给同一张图
    if (container === imageList) {
      const entry = listItemCache.get(id);
      if (entry) entry.item.focus();
    } else {
      const node = manageGrid.querySelector(
        `.manage-item[data-id="${id}"]`
      );
      if (node) node.focus();
    }
  }
}

imageList.addEventListener("keydown", (event) =>
  handleReorderKey(event, imageList, ".image-item")
);

imageList.addEventListener("dragstart", (event) => {
  const item = event.target.closest(".image-item");
  if (!item) return;

  dragId = Number(item.dataset.id);
  item.classList.add("dragging");

  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", String(dragId));
});

imageList.addEventListener("dragend", (event) => {
  const item = event.target.closest(".image-item");
  if (item) {
    item.classList.remove("dragging");
  }

  imageList.querySelectorAll(".drag-over").forEach((el) => {
    el.classList.remove("drag-over");
  });

  dragId = null;
});

imageList.addEventListener("dragover", (event) => {
  if (dragId == null) return;

  event.preventDefault();

  const item = event.target.closest(".image-item");

  imageList.querySelectorAll(".drag-over").forEach((el) => {
    if (el !== item) {
      el.classList.remove("drag-over");
    }
  });

  if (item && Number(item.dataset.id) !== dragId) {
    item.classList.add("drag-over");
  }

  event.dataTransfer.dropEffect = "move";
});

imageList.addEventListener("dragleave", (event) => {
  if (!imageList.contains(event.relatedTarget)) {
    imageList.querySelectorAll(".drag-over").forEach((el) => {
      el.classList.remove("drag-over");
    });
  }
});

imageList.addEventListener("drop", (event) => {
  event.preventDefault();

  const target = event.target.closest(".image-item");
  if (!target || dragId == null) return;

  const targetId = Number(target.dataset.id);
  if (targetId === dragId) return;

  const isRow = getComputedStyle(imageList).flexDirection === "row";
  const rect = target.getBoundingClientRect();
  const insertAfter = isRow
    ? event.clientX > rect.left + rect.width / 2
    : event.clientY > rect.top + rect.height / 2;

  const changed = reorderSelectedIds(dragId, targetId, insertAfter);

  dragId = null;

  if (changed) {
    render();
  }
});

// ==============================
// 触摸端长按拖拽排序（仅缩略图条）
// ==============================

function isImageListRow() {
  return getComputedStyle(imageList).flexDirection === "row";
}

function getTouchById(touchList, id) {
  for (const touch of touchList) {
    if (touch.identifier === id) return touch;
  }
  return null;
}

function getVisibleImageItems(excludeItem = null) {
  return Array.from(imageList.querySelectorAll(".image-item")).filter(
    (item) =>
      item !== excludeItem &&
      !item.classList.contains("touch-drag-source")
  );
}

function updateTouchDragPosition(clientX, clientY) {
  if (touchDrag.ghost) {
    touchDrag.ghost.style.left = `${clientX - touchDrag.offsetX}px`;
    touchDrag.ghost.style.top = `${clientY - touchDrag.offsetY}px`;
  }

  if (!touchDrag.placeholder) return;

  const isRow = isImageListRow();
  const pointer = isRow ? clientX : clientY;
  const items = getVisibleImageItems(touchDrag.sourceItem);

  let target = null;

  for (const item of items) {
    const rect = item.getBoundingClientRect();
    const center = isRow
      ? rect.left + rect.width / 2
      : rect.top + rect.height / 2;

    if (pointer < center) {
      target = item;
      break;
    }
  }

  if (target) {
    if (touchDrag.placeholder.nextElementSibling !== target) {
      imageList.insertBefore(touchDrag.placeholder, target);
    }
  } else if (imageList.lastElementChild !== touchDrag.placeholder) {
    imageList.appendChild(touchDrag.placeholder);
  }
}

function cleanupTouchDrag() {
  if (touchDrag.timer) {
    clearTimeout(touchDrag.timer);
    touchDrag.timer = null;
  }

  if (touchDrag.ghost) {
    touchDrag.ghost.remove();
    touchDrag.ghost = null;
  }

  if (touchDrag.placeholder) {
    touchDrag.placeholder.remove();
    touchDrag.placeholder = null;
  }

  if (touchDrag.sourceItem) {
    touchDrag.sourceItem.classList.remove("touch-drag-source");
    touchDrag.sourceItem = null;
  }

  imageList
    .querySelectorAll(".image-item.drag-over")
    .forEach((el) => el.classList.remove("drag-over"));

  touchDrag.pendingId = null;
  touchDrag.pendingItem = null;
  touchDrag.touchId = null;
  touchDrag.active = false;
  touchDrag.dragId = null;
}

function startTouchDrag() {
  if (!touchDrag.pendingItem || touchDrag.pendingId === null) return;

  const item = touchDrag.pendingItem;
  const rect = item.getBoundingClientRect();

  touchDrag.active = true;
  touchDrag.dragId = touchDrag.pendingId;
  touchDrag.sourceItem = item;

  suppressImageListClickUntil = Date.now() + 800;

  if (navigator.vibrate) {
    try {
      navigator.vibrate(15);
    } catch {
      // 忽略不支持振动
    }
  }

  const placeholder = document.createElement("div");
  placeholder.className = "touch-drag-placeholder";
  placeholder.style.width = `${rect.width}px`;
  placeholder.style.height = `${rect.height}px`;

  imageList.insertBefore(placeholder, item);
  touchDrag.placeholder = placeholder;

  item.classList.add("touch-drag-source");

  const ghost = item.cloneNode(true);
  ghost.classList.remove("touch-drag-source", "drag-over");
  ghost.classList.add("touch-drag-ghost");
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;
  ghost.style.left = `${touchDrag.startX - touchDrag.offsetX}px`;
  ghost.style.top = `${touchDrag.startY - touchDrag.offsetY}px`;

  document.body.appendChild(ghost);
  touchDrag.ghost = ghost;

  touchDrag.pendingItem = null;
}

imageList.addEventListener(
  "touchstart",
  (event) => {
    if (event.touches.length !== 1) return;
    if (event.target.closest("button")) return;

    const item = event.target.closest(".image-item");
    if (!item) return;
    if (getActiveImages().length < 2) return;

    cleanupTouchDrag();

    const touch = event.touches[0];
    const rect = item.getBoundingClientRect();

    touchDrag.pendingId = Number(item.dataset.id);
    touchDrag.pendingItem = item;
    touchDrag.touchId = touch.identifier;
    touchDrag.startX = touch.clientX;
    touchDrag.startY = touch.clientY;
    touchDrag.offsetX = touch.clientX - rect.left;
    touchDrag.offsetY = touch.clientY - rect.top;

    touchDrag.timer = setTimeout(startTouchDrag, 350);
  },
  { passive: true }
);

document.addEventListener(
  "touchmove",
  (event) => {
    if (touchDrag.touchId === null) return;

    const touch = getTouchById(event.touches, touchDrag.touchId);
    if (!touch) return;

    if (!touchDrag.active) {
      const moved = Math.hypot(
        touch.clientX - touchDrag.startX,
        touch.clientY - touchDrag.startY
      );

      if (moved > 12) {
        cleanupTouchDrag();
      }
      return;
    }

    event.preventDefault();
    updateTouchDragPosition(touch.clientX, touch.clientY);
  },
  { passive: false }
);

function endTouchDrag(event, cancelled = false) {
  if (touchDrag.touchId === null) return;

  const endedTouch = getTouchById(event.changedTouches, touchDrag.touchId);
  if (!endedTouch) return;

  const wasActive = touchDrag.active;
  const dragIdValue = touchDrag.dragId;
  const placeholder = touchDrag.placeholder;

  let insertIndex = -1;

  if (wasActive && placeholder) {
    insertIndex = 0;

    for (const child of imageList.children) {
      if (child === placeholder) break;

      if (
        child.classList.contains("image-item") &&
        !child.classList.contains("touch-drag-source")
      ) {
        insertIndex += 1;
      }
    }
  }

  cleanupTouchDrag();

  if (!wasActive || cancelled || insertIndex < 0) return;

  suppressImageListClickUntil = Date.now() + 350;

  const fromIndex = selectedOrderIds.indexOf(dragIdValue);
  if (fromIndex === -1) return;

  selectedOrderIds.splice(fromIndex, 1);
  selectedOrderIds.splice(insertIndex, 0, dragIdValue);

  render();
}

document.addEventListener("touchend", (event) => endTouchDrag(event));
document.addEventListener("touchcancel", (event) =>
  endTouchDrag(event, true)
);

imageList.addEventListener("contextmenu", (event) => {
  if (event.target.closest(".image-item")) {
    event.preventDefault();
  }
});

// ==============================
// 管理弹窗与清空
// ==============================

const CLEAR_CONFIRM_KEY = "image-stitcher-clear-confirm-enabled";

function isClearConfirmEnabled() {
  try {
    return localStorage.getItem(CLEAR_CONFIRM_KEY) !== "false";
  } catch {
    return true;
  }
}

function setClearConfirmEnabled(enabled) {
  try {
    localStorage.setItem(CLEAR_CONFIRM_KEY, String(enabled));
  } catch {
    // 隐私模式等情况下忽略
  }

  clearConfirmEnabled.checked = enabled;
}

clearConfirmEnabled.addEventListener("change", () => {
  setClearConfirmEnabled(clearConfirmEnabled.checked);
});

function clearAllImages() {
  images.forEach((image) => URL.revokeObjectURL(image.url));
  images = [];
  selectedOrderIds = [];
  dragId = null;

  if (lightbox.open) closeLightbox();
  if (manageDialog.open) manageDialog.close();

  if (isPersistEnabled()) {
    clearImagesDB();
  }

  render();
}

function requestClearAll() {
  if (images.length === 0) return;

  if (!isClearConfirmEnabled()) {
    clearAllImages();
    return;
  }

  clearConfirmText.textContent = t("clear_confirm_text_n", {
    n: images.length,
  });
  clearConfirmSkip.checked = false;
  clearConfirmDialog.showModal();
}

clearAllButton.addEventListener("click", requestClearAll);
manageClear.addEventListener("click", requestClearAll);

clearConfirmCancel.addEventListener("click", () => {
  clearConfirmDialog.close();
});

clearConfirmOk.addEventListener("click", () => {
  if (clearConfirmSkip.checked) {
    setClearConfirmEnabled(false);
  }

  clearConfirmDialog.close();
  clearAllImages();
});

clearConfirmDialog.addEventListener("click", (event) => {
  if (event.target === clearConfirmDialog) {
    clearConfirmDialog.close();
  }
});

// 管理弹窗

function openManage() {
  renderManage();
  manageDialog.showModal();
}

function closeManage() {
  if (manageDialog.open) {
    manageDialog.close();
  }
}

manageButton.addEventListener("click", openManage);
manageClose.addEventListener("click", closeManage);
manageDone.addEventListener("click", closeManage);

function renderManage() {
  manageGrid.innerHTML = "";

  const activeImages = getActiveImages();

  manageCount.textContent =
    activeImages.length === images.length
      ? t("manage_count_all", { n: images.length })
      : t("manage_count_partial", {
          n: images.length,
          m: activeImages.length,
        });

  manageClear.disabled = images.length === 0;

  if (images.length === 0) {
    manageGrid.innerHTML = `<p class="empty-message">${t("empty_images")}</p>`;
    return;
  }

  images.forEach((image) => {
    const number = selectedOrderIds.indexOf(image.id) + 1;
    const selected = number > 0;

    const item = document.createElement("div");
    item.className = "manage-item";
    item.dataset.id = image.id;
    const displayName = getImageName(image);
    item.title = displayName;
    item.setAttribute("role", "button");
    item.tabIndex = 0;
    item.setAttribute("aria-pressed", String(selected));
    item.setAttribute("aria-label", displayName);

    if (selected) {
      item.classList.add("selected");
    } else {
      item.classList.add("unselected");
    }

    const thumbnail = document.createElement("img");
    thumbnail.src = image.url;
    thumbnail.alt = displayName;
    item.appendChild(thumbnail);

    if (selected) {
      const badge = document.createElement("span");
      badge.className = "selection-number";
      badge.textContent = number;
      item.appendChild(badge);
    }

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "thumb-delete";
    deleteButton.dataset.action = "delete";
    deleteButton.title = t("delete");
    deleteButton.textContent = "✕";
    item.appendChild(deleteButton);

    manageGrid.appendChild(item);
  });
}

function toggleManageSelection(id) {
  const imageIndex = images.findIndex((img) => img.id === id);
  if (imageIndex === -1) return;

  const image = images[imageIndex];
  const position = selectedOrderIds.indexOf(id);

  if (position !== -1) {
    selectedOrderIds.splice(position, 1);
    image.selected = false;
  } else {
    selectedOrderIds.push(id);
    image.selected = true;
  }

  render();
}

manageGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='delete']");

  if (button) {
    const item = button.closest(".manage-item");
    if (!item) return;

    const index = images.findIndex(
      (image) => image.id === Number(item.dataset.id)
    );

    if (index === -1) return;

    const id = images[index].id;
    URL.revokeObjectURL(images[index].url);
    images.splice(index, 1);
    selectedOrderIds = selectedOrderIds.filter((item) => item !== id);
    render();
    return;
  }

  const item = event.target.closest(".manage-item");
  if (!item) return;

  toggleManageSelection(Number(item.dataset.id));
});

manageGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const item = event.target.closest(".manage-item");
  // 焦点在删除按钮上时交给按钮自身处理
  if (!item || event.target !== item) return;

  event.preventDefault();
  toggleManageSelection(Number(item.dataset.id));
});

// 管理窗口同样支持 Alt + 方向键排序
manageGrid.addEventListener("keydown", (event) =>
  handleReorderKey(event, manageGrid, ".manage-item")
);


function render() {
  renderList();
  drawCanvas();

  if (manageDialog.open) {
    renderManage();
  }
}

// ==============================
// 示例图片
// ==============================

async function loadExamples() {
  if (images.length > 0) return;
  if (exampleUrls.length === 0) return;

  const items = await Promise.all(
    exampleUrls.map(async (url, index) => {
      const img = new Image();
      img.src = url;

      try {
        await img.decode();
      } catch {
        return null;
      }

      return {
        id: nextId++,
        // 名字按语言实时生成，切换语言后 tooltip / 预览标题跟着变
        file: { name: "" },
        sampleIndex: index + 1,
        url,
        img,
        selected: true,
        isExample: true,
      };
    })
  );

  const valid = items.filter(Boolean);
  if (valid.length === 0) return;

  // 加载期间用户可能已经导入真实图片
  if (images.length > 0) return;

  images = [...valid, ...images];
  selectedOrderIds = [...valid.map((item) => item.id), ...selectedOrderIds];

  render();
}

function removeExampleImages() {
  const exampleIds = new Set(
    images.filter((image) => image.isExample).map((image) => image.id)
  );

  if (exampleIds.size === 0) return;

  images = images.filter((image) => {
    if (!image.isExample) return true;

    if (image.url.startsWith("blob:")) {
      URL.revokeObjectURL(image.url);
    }

    return false;
  });

  selectedOrderIds = selectedOrderIds.filter((id) => !exampleIds.has(id));
}

// 显示名：示例图按当前语言实时生成，真实图片用文件名
function getImageName(image) {
  return image.isExample
    ? t("sample_name", { n: image.sampleIndex })
    : image.file.name;
}

// id -> image 惰性索引。所有修改 images 的位置（push / splice / 重新赋值）
// 都会改变引用或长度，据此判断失效即可，无需在各修改点手动同步。
let imageIndex = null;
let imageIndexSource = null;
let imageIndexLength = -1;

function getImageIndex() {
  if (
    imageIndex === null ||
    imageIndexSource !== images ||
    imageIndexLength !== images.length
  ) {
    imageIndex = new Map(images.map((image) => [image.id, image]));
    imageIndexSource = images;
    imageIndexLength = images.length;
  }
  return imageIndex;
}

function getActiveImages() {
  const index = getImageIndex();
  const result = [];
  for (const id of selectedOrderIds) {
    const image = index.get(id);
    if (image) result.push(image);
  }
  return result;
}

// id -> { item, badge }，按 id 复用节点，避免每次 render 重建整条缩略图
const listItemCache = new Map();

function createListItem(image) {
  const item = document.createElement("div");
  item.className = "image-item";
  item.dataset.id = image.id;
  item.draggable = true;
  item.tabIndex = 0;
  item.title = getImageName(image);

  const indexBadge = document.createElement("span");
  indexBadge.className = "image-index";

  const thumbnail = document.createElement("img");
  thumbnail.src = image.url;
  thumbnail.alt = getImageName(image);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "thumb-delete";
  deleteButton.dataset.action = "delete";
  deleteButton.title = t("delete");
  deleteButton.textContent = "✕";

  item.append(indexBadge, thumbnail, deleteButton);
  return { item, badge: indexBadge, thumbnail, deleteButton };
}

function renderList() {
  const activeImages = getActiveImages();

  imageCount.textContent =
    activeImages.length === images.length
      ? t("count_n", { n: images.length })
      : t("count_partial", { a: activeImages.length, b: images.length });

  if (images.length === 0 || activeImages.length === 0) {
    imageList.innerHTML = `<p class="empty-message">${t(
      images.length === 0 ? "empty_images" : "no_selected_images"
    )}</p>`;
    listItemCache.clear();
    return;
  }

  const emptyMsg = imageList.querySelector(".empty-message");
  if (emptyMsg) emptyMsg.remove();

  const activeIds = new Set(activeImages.map((image) => image.id));

  for (const [id, entry] of listItemCache) {
    if (!activeIds.has(id)) {
      entry.item.remove();
      listItemCache.delete(id);
    }
  }

  const domItems = Array.from(imageList.children);
  const orderUnchanged =
    domItems.length === activeImages.length &&
    domItems.every(
      (el, i) => Number(el.dataset.id) === activeImages[i].id
    );

  activeImages.forEach((image, index) => {
    let entry = listItemCache.get(image.id);

    if (!entry) {
      entry = createListItem(image);
      listItemCache.set(image.id, entry);
    }

    entry.badge.textContent = index + 1;

    // 复用节点也要刷新语言相关文案（切换语言时走这里）
    const name = getImageName(image);
    if (entry.item.title !== name) {
      entry.item.title = name;
      entry.thumbnail.alt = name;
    }
    entry.deleteButton.title = t("delete");

    // 拖拽可能残留这些状态，复用节点时清掉
    entry.item.classList.remove("dragging", "drag-over", "touch-drag-source");

    // 顺序已正确时无需移动 DOM；否则靠追加把节点依次排到末尾
    if (!orderUnchanged && imageList.lastElementChild !== entry.item) {
      imageList.appendChild(entry.item);
    }
  });
}


// ==============================
// Canvas 图片拼接
// ==============================

function parseRatio(value) {
  if (value === "original") return null;

  let w, h;

  if (value === "custom") {
    w = Number(options.customRatioW);
    h = Number(options.customRatioH);
  } else {
    [w, h] = value.split(":").map(Number);
  }

  // 非法比例返回 null（原比例），避免 Infinity / NaN 污染画布尺寸
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    return null;
  }

  return w / h;
}

function hexToRgba(hex, alpha) {
  let value = hex.replace("#", "");

  if (value.length === 3) {
    value = value
      .split("")
      .map((char) => char + char)
      .join("");
  }

  const num = parseInt(value, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function computeLayout() {
  const gap = options.gap;
  const ratio = parseRatio(options.ratio);
  const items = [];
  const activeImages = getActiveImages();

  let width = 0;
  let height = 0;

  if (mode === "horizontal") {
    let x = 0;
    let maxHeight = 0;

    activeImages.forEach(({ img }) => {
      const h = options.baseSize;
      const w = ratio
        ? options.baseSize * ratio
        : options.baseSize * (img.width / img.height);

      items.push({ img, x, y: 0, w, h });

      x += w + gap;
      maxHeight = Math.max(maxHeight, h);
    });

    width = Math.max(0, x - gap);
    height = maxHeight;
  } else if (mode === "vertical") {
    let y = 0;
    let maxWidth = 0;

    activeImages.forEach(({ img }) => {
      const w = options.baseSize;
      const h = ratio
        ? options.baseSize / ratio
        : options.baseSize * (img.height / img.width);

      items.push({ img, x: 0, y, w, h });

      y += h + gap;
      maxWidth = Math.max(maxWidth, w);
    });

    width = maxWidth;
    height = Math.max(0, y - gap);
  } else {
    const cols = Math.min(options.gridColumns, activeImages.length);
    const cellW = options.cellWidth;
    const cellH = options.cellHeight;
    const rows = Math.ceil(activeImages.length / cols);

    activeImages.forEach(({ img }, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;

      items.push({
        img,
        x: col * (cellW + gap),
        y: row * (cellH + gap),
        w: cellW,
        h: cellH,
      });
    });

    width = cols * cellW + gap * (cols - 1);
    height = rows * cellH + gap * (rows - 1);
  }

  return { width, height, items };
}

function drawImageFit(img, x, y, w, h, fit) {
  if (fit === "stretch") {
    ctx.drawImage(img, x, y, w, h);
    return;
  }

  const imgRatio = img.width / img.height;
  const boxRatio = w / h;

  if (fit === "cover") {
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;

    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = (img.height - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    return;
  }

  const scale = Math.min(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;

  ctx.drawImage(img, dx, dy, dw, dh);
}

// 高频滑块输入用 rAF 合并重绘；导出 / 灯箱等读取画布前先 flush，
// 保证拿到的是最新画布内容。
let drawFrame = null;

function scheduleDraw() {
  if (drawFrame !== null) return;
  drawFrame = requestAnimationFrame(() => {
    drawFrame = null;
    drawCanvas();
  });
}

function flushDraw() {
  if (drawFrame === null) return;
  cancelAnimationFrame(drawFrame);
  drawFrame = null;
  drawCanvas();
}

function drawCanvas() {
  // 同步绘制时取消挂起的 rAF，避免同一帧重复重绘
  if (drawFrame !== null) {
    cancelAnimationFrame(drawFrame);
    drawFrame = null;
  }

  clearQualityPreview();

  const activeImages = getActiveImages();

  if (activeImages.length === 0) {
    canvas.width = 0;
    canvas.height = 0;
    canvas.style.display = "none";
    canvasEmpty.style.display = "block";
    canvasEmpty.textContent =
      images.length === 0
        ? t("empty_preview")
        : t("no_selected_preview");
    previewSize.textContent =
      images.length === 0 ? t("waiting") : t("no_selected_size");
    exportButton.disabled = true;
    updateExportUI();

    const arrows = document.querySelector("#crop-arrows");
    const hintText = document.querySelector("#crop-hint-text");

    if (arrows) {
      arrows.querySelectorAll(".crop-arrow").forEach((el) => {
        el.classList.remove("visible");
      });
      arrows.classList.remove("with-text");
    }

    if (hintText) {
      hintText.hidden = true;
    }

    schedulePersistSave();
    return;
  }

  const layout = computeLayout();

  let scale = 1;
  const maxSide = Math.max(layout.width, layout.height);

  if (maxSide > MAX_CANVAS_SIDE) {
    scale = Math.min(scale, MAX_CANVAS_SIDE / maxSide);
  }

  const area = layout.width * layout.height;
  if (area > MAX_CANVAS_AREA) {
    scale = Math.min(scale, Math.sqrt(MAX_CANVAS_AREA / area));
  }

  const targetWidth = Math.max(1, Math.ceil(layout.width * scale));
  const targetHeight = Math.max(1, Math.ceil(layout.height * scale));

  // 赋值即清空画布，尺寸没变时跳过
  if (canvas.width !== targetWidth) canvas.width = targetWidth;
  if (canvas.height !== targetHeight) canvas.height = targetHeight;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  if (options.bgAlpha > 0) {
    ctx.fillStyle = hexToRgba(options.bgColor, options.bgAlpha);
    ctx.fillRect(0, 0, layout.width, layout.height);
  }

  ctx.globalAlpha = options.imgAlpha;

  layout.items.forEach(({ img, x, y, w, h }) => {
    drawImageFit(img, x, y, w, h, options.fit);
  });

  ctx.globalAlpha = 1;

  canvas.style.display = "block";
  canvasEmpty.style.display = "none";

  const scaledNote = scale < 1 ? t("scaled_note") : "";
  previewSize.textContent = `${canvas.width} × ${canvas.height} px${scaledNote}`;

  exportButton.disabled = isExporting || activeImages.length === 0;
  updateExportUI();
  updatePreviewDisplay();
  schedulePersistSave();
}


// ==============================
// 导出 PNG, JPEG 等格式
// ==============================

function createUniqueFilename(format = "png") {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");

  const stamp = [
    now.getFullYear(),
    pad(now.getMonth() + 1),
    pad(now.getDate()),
    "-",
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join("");

  const random = Math.random()
    .toString(36)
    .slice(2, 6)
    .padEnd(4, "0");

  const ext = format === "jpeg" ? "jpg" : format;

  return `image-stitcher-${stamp}-${random}.${ext}`;
}

exportButton.addEventListener("click", () => {
  toggleExportMenu(false);

  if (isExporting) return;

  flushDraw();

  const format = options.exportFormat;
  const mimeMap = {
    png: "image/png",
    jpeg: "image/jpeg",
    webp: "image/webp",
  };
  const mime = mimeMap[format] || "image/png";
  const quality = format === "png" ? undefined : options.exportQuality;

  isExporting = true;
  exportButton.disabled = true;
  exportButton.textContent = t("exporting");

  let exportCanvas = canvas;
  let tempCanvas = null;

  // JPEG 不支持透明：用背景色不透明铺底，再画原画布
  if (format === "jpeg") {
    tempCanvas = document.createElement("canvas");
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;

    const tctx = tempCanvas.getContext("2d");
    tctx.fillStyle = options.bgColor || "#ffffff";
    tctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tctx.drawImage(canvas, 0, 0);

    exportCanvas = tempCanvas;
  }

  exportCanvas.toBlob(
    (blob) => {
      isExporting = false;
      exportButton.disabled = getActiveImages().length === 0;
      updateExportUI();

      if (!blob) {
        showToast(t("export_fail"), 4000);
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = createUniqueFilename(format);
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    mime,
    quality
  );
});


// ==============================
// 主题（跟随系统 / 浅色 / 深色）
// ==============================

const themeToggle = document.querySelector("#theme-toggle");
const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");

const THEME_KEY = "image-stitcher-theme";
const THEME_MODES = ["auto", "light", "dark"];
const THEME_ICONS = {
  auto: "🖥️",
  light: "☀️",
  dark: "🌙",
};

function readStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return THEME_MODES.includes(value) ? value : "auto";
  } catch {
    return "auto";
  }
}

function saveTheme(value) {
  try {
    localStorage.setItem(THEME_KEY, value);
  } catch {
    // 隐私模式等情况下忽略
  }
}

let themeMode = readStoredTheme();

function applyTheme() {
  const effective =
    themeMode === "auto"
      ? themeMedia.matches
        ? "dark"
        : "light"
      : themeMode;

  document.documentElement.dataset.theme = effective;

  themeToggle.textContent = THEME_ICONS[themeMode];

  const name = t(`theme_${themeMode}`);
  let title = t("theme_title", { name });

  if (themeMode === "auto") {
    title += t(effective === "dark" ? "theme_current_dark" : "theme_current_light");
  }

  themeToggle.title = title;
}

themeToggle.addEventListener("click", () => {
  const index = THEME_MODES.indexOf(themeMode);
  themeMode = THEME_MODES[(index + 1) % THEME_MODES.length];
  saveTheme(themeMode);
  applyTheme();
});

themeMedia.addEventListener("change", () => {
  if (themeMode === "auto") applyTheme();
});

applyTheme();


// ==============================
// 预览显示尺寸（极端比例最小 1/2）
// ==============================

const canvasContainer = canvas.parentElement;

function updatePreviewDisplay() {
  if (getActiveImages().length === 0 || canvas.width === 0 || canvas.height === 0) return;

  const style = getComputedStyle(canvasContainer);
  const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
  const availW = canvasContainer.clientWidth - padX;
  const availH = canvasContainer.clientHeight - padY;

  if (availW <= 0 || availH <= 0) return;

  const containScale = Math.min(availW / canvas.width, availH / canvas.height);
  let displayScale = containScale;

  const w = canvas.width * containScale;
  const h = canvas.height * containScale;

  if (w < availW / 4) {
    displayScale = availW / 4 / canvas.width;
  } else if (h < availH / 4) {
    displayScale = availH / 4 / canvas.height;
  }

  const finalW = canvas.width * displayScale;
  const finalH = canvas.height * displayScale;

  canvas.style.width = `${finalW}px`;
  canvas.style.height = `${finalH}px`;

  if (qualityPreview) {
    qualityPreview.style.width = `${finalW}px`;
    qualityPreview.style.height = `${finalH}px`;
  }

  // 裁剪指示：只有显示尺寸超出容器时才出现
  const cropX = finalW > availW + 1;
  const cropY = finalH > availH + 1;

  const arrows = document.querySelector("#crop-arrows");
  const hintText = document.querySelector("#crop-hint-text");

  if (!arrows || !hintText) return;

  arrows.querySelector(".crop-arrow-up").classList.toggle("visible", cropY);
  arrows.querySelector(".crop-arrow-down").classList.toggle("visible", cropY);
  arrows.querySelector(".crop-arrow-left").classList.toggle("visible", cropX);
  arrows.querySelector(".crop-arrow-right").classList.toggle("visible", cropX);

  const hasCrop = cropX || cropY;

  hintText.hidden = !hasCrop;
  arrows.classList.toggle("with-text", hasCrop);
}

if (typeof ResizeObserver !== "undefined") {
  const previewObserver = new ResizeObserver(() => {
    if (getActiveImages().length > 0) updatePreviewDisplay();
  });
  previewObserver.observe(canvasContainer);
} else {
  window.addEventListener("resize", () => {
    if (getActiveImages().length > 0) updatePreviewDisplay();
  });
}


// ==============================
// 灯箱（主预览 / 单张缩略图）
// ==============================

const lightbox = document.querySelector("#lightbox");
const lightboxStage = document.querySelector("#lightbox-stage");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxFit = document.querySelector("#lightbox-fit");
const lightboxActual = document.querySelector("#lightbox-actual");
const lightboxClose = document.querySelector("#lightbox-close");

const lightboxState = {
  scale: 1,
  x: 0,
  y: 0,
  tempUrl: null,
  pointers: new Map(),
  lastDistance: 0,
  dragging: false,
  lastX: 0,
  lastY: 0,
  multiTouch: false,
  tapTime: 0,
  tapX: 0,
  tapY: 0,
};

function applyLightboxTransform() {
  lightboxImg.style.transform = `translate(${lightboxState.x}px, ${lightboxState.y}px) scale(${lightboxState.scale})`;
}

function resetLightboxView(fit) {
  const imgW = lightboxImg.naturalWidth;
  const imgH = lightboxImg.naturalHeight;
  if (!imgW || !imgH) return;

  const stageW = lightboxStage.clientWidth;
  const stageH = lightboxStage.clientHeight;

  if (fit) {
    lightboxState.scale = Math.min(stageW / imgW, stageH / imgH);
  } else {
    lightboxState.scale = 1;
  }

  lightboxState.x = 0;
  lightboxState.y = 0;
  applyLightboxTransform();
}

function getPointerDistance() {
  const points = Array.from(lightboxState.pointers.values());
  if (points.length < 2) return 0;
  return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
}

function getPointerCenter() {
  const points = Array.from(lightboxState.pointers.values());
  if (points.length < 2) return { x: 0, y: 0 };
  return {
    x: (points[0].x + points[1].x) / 2,
    y: (points[0].y + points[1].y) / 2,
  };
}

function openLightbox(src, title, isTemp, loading = false) {
  if (lightboxState.tempUrl) {
    URL.revokeObjectURL(lightboxState.tempUrl);
    lightboxState.tempUrl = null;
  }

  lightboxTitle.textContent = title || t("preview_default");

  if (isTemp && src) {
    lightboxState.tempUrl = src;
  }

  lightboxState.pointers.clear();
  lightboxState.dragging = false;

  if (loading) {
    lightboxState.scale = 1;
    lightboxState.x = 0;
    lightboxState.y = 0;
    lightboxImg.style.transform = "";
    lightboxImg.removeAttribute("src");
    lightboxImg.style.visibility = "hidden";
    lightboxLoading.hidden = false;
  } else {
    lightboxLoading.hidden = true;
    lightboxImg.style.visibility = "";
    lightboxImg.src = src;

    const doReset = () => {
      if (lightboxImg.naturalWidth) {
        resetLightboxView(true);
      }
    };

    if (lightboxImg.complete && lightboxImg.naturalWidth) {
      requestAnimationFrame(doReset);
    } else {
      lightboxImg.onload = () => requestAnimationFrame(doReset);
    }
  }

  if (!lightbox.open) {
    lightbox.showModal();
  }
}

function closeLightbox() {
  if (lightbox.open) {
    lightbox.close();
  }

  lightboxState.pointers.clear();
  lightboxState.dragging = false;
  lightboxState.scale = 1;
  lightboxState.x = 0;
  lightboxState.y = 0;
  lightboxImg.style.transform = "";
  lightboxLoading.hidden = true;
  lightboxImg.style.visibility = "";

  if (lightboxState.tempUrl) {
    URL.revokeObjectURL(lightboxState.tempUrl);
    lightboxState.tempUrl = null;
  }

  lightboxImg.removeAttribute("src");
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxFit.addEventListener("click", () => resetLightboxView(true));
lightboxActual.addEventListener("click", () => resetLightboxView(false));

lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeLightbox();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

lightboxStage.addEventListener("wheel", (event) => {
  event.preventDefault();

  const rect = lightboxStage.getBoundingClientRect();
  const mouseX = event.clientX - rect.left - rect.width / 2;
  const mouseY = event.clientY - rect.top - rect.height / 2;

  const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
  const newScale = Math.min(10, Math.max(0.1, lightboxState.scale * factor));
  const ratio = newScale / lightboxState.scale;

  lightboxState.x = mouseX - (mouseX - lightboxState.x) * ratio;
  lightboxState.y = mouseY - (mouseY - lightboxState.y) * ratio;
  lightboxState.scale = newScale;

  applyLightboxTransform();
}, { passive: false });

lightboxStage.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;

  if (lightboxState.pointers.size === 0) {
    lightboxState.multiTouch = false;
  } else {
    lightboxState.multiTouch = true;
  }

  lightboxStage.setPointerCapture(event.pointerId);
  lightboxState.pointers.set(event.pointerId, {
    x: event.clientX,
    y: event.clientY,
    startX: event.clientX,
    startY: event.clientY,
  });

  if (lightboxState.pointers.size === 1) {
    lightboxState.dragging = true;
    lightboxState.lastX = event.clientX;
    lightboxState.lastY = event.clientY;
  } else if (lightboxState.pointers.size === 2) {
    lightboxState.dragging = false;
    lightboxState.lastDistance = getPointerDistance();
  }
});

lightboxStage.addEventListener("pointermove", (event) => {
  const existing = lightboxState.pointers.get(event.pointerId);
  if (!existing) return;

  lightboxState.pointers.set(event.pointerId, {
    x: event.clientX,
    y: event.clientY,
    startX: existing.startX,
    startY: existing.startY,
  });

  if (lightboxState.pointers.size === 1 && lightboxState.dragging) {
    const dx = event.clientX - lightboxState.lastX;
    const dy = event.clientY - lightboxState.lastY;

    lightboxState.x += dx;
    lightboxState.y += dy;
    lightboxState.lastX = event.clientX;
    lightboxState.lastY = event.clientY;

    applyLightboxTransform();
  } else if (lightboxState.pointers.size === 2) {
    const distance = getPointerDistance();

    if (lightboxState.lastDistance > 0) {
      const ratio = distance / lightboxState.lastDistance;
      const newScale = Math.min(10, Math.max(0.1, lightboxState.scale * ratio));
      const actualRatio = newScale / lightboxState.scale;

      const center = getPointerCenter();
      const rect = lightboxStage.getBoundingClientRect();
      const cx = center.x - rect.left - rect.width / 2;
      const cy = center.y - rect.top - rect.height / 2;

      lightboxState.x = cx - (cx - lightboxState.x) * actualRatio;
      lightboxState.y = cy - (cy - lightboxState.y) * actualRatio;
      lightboxState.scale = newScale;

      applyLightboxTransform();
    }

    lightboxState.lastDistance = distance;
  }
});

function endLightboxPointer(event) {
  const pointer = lightboxState.pointers.get(event.pointerId);
  lightboxState.pointers.delete(event.pointerId);

  // 触摸双击复原：单指、移动小、非多指手势
  if (pointer && lightboxState.pointers.size === 0 && !lightboxState.multiTouch) {
    const moved = Math.hypot(
      event.clientX - pointer.startX,
      event.clientY - pointer.startY
    );

    if (moved < 8) {
      const now = performance.now();
      const dt = now - lightboxState.tapTime;
      const dist = Math.hypot(
        event.clientX - lightboxState.tapX,
        event.clientY - lightboxState.tapY
      );

      if (dt < 320 && dist < 30) {
        resetLightboxView(true);
        lightboxState.tapTime = 0;
      } else {
        lightboxState.tapTime = now;
        lightboxState.tapX = event.clientX;
        lightboxState.tapY = event.clientY;
      }
    } else {
      lightboxState.tapTime = 0;
    }
  }

  if (lightboxState.pointers.size === 0) {
    lightboxState.dragging = false;
  } else if (lightboxState.pointers.size === 1) {
    const remaining = Array.from(lightboxState.pointers.values())[0];
    lightboxState.lastX = remaining.x;
    lightboxState.lastY = remaining.y;
    lightboxState.dragging = true;
  }
}

lightboxStage.addEventListener("pointerup", endLightboxPointer);
lightboxStage.addEventListener("pointercancel", endLightboxPointer);

lightboxStage.addEventListener("dblclick", () => {
  resetLightboxView(true);
});

lightboxStage.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

canvas.addEventListener("click", () => {
  if (suppressCanvasClick) {
    suppressCanvasClick = false;
    return;
  }

  if (getActiveImages().length === 0) return;

  flushDraw();

  openLightbox("", t("preview_title"), false, true);

  canvas.toBlob((blob) => {
    if (!blob) {
      closeLightbox();
      showToast(t("preview_fail"), 3500);
      return;
    }

    const url = URL.createObjectURL(blob);

    if (!lightbox.open) {
      URL.revokeObjectURL(url);
      return;
    }

    openLightbox(url, t("preview_title"), true, false);
  }, "image/png");
});

// ==============================
// 下拉复位预览（触摸）
// ==============================

let suppressCanvasClick = false;

const pullIndicator = document.querySelector("#pull-indicator");
const pullText = document.querySelector("#pull-text");

const PULL_THRESHOLD = 64;
const MAX_PULL = 110;

let pullStartY = null;
let pullDistance = 0;
let pullActive = false;

function setPullUI(distance, ready) {
  if (!pullIndicator || !pullText) return;

  pullIndicator.classList.toggle("visible", distance > 4);
  pullIndicator.classList.toggle("ready", ready);
  pullIndicator.style.transform = `translate(-50%, ${
    Math.min(distance, MAX_PULL) - 48
  }px)`;
  pullText.textContent = ready ? t("pull_release") : t("pull_hint");
}

function resetPullUI() {
  if (!pullIndicator || !pullText) return;

  pullIndicator.classList.remove("visible", "ready");
  pullIndicator.style.transform = "";
  pullText.textContent = t("pull_hint");
}

canvasContainer.addEventListener(
  "touchstart",
  (event) => {
    if (event.touches.length !== 1) return;
    if (getActiveImages().length === 0) return;
    if (window.scrollY > 0) return;
    if (
      lightbox.open ||
      pickerDialog.open ||
      manageDialog.open ||
      clearConfirmDialog.open
    ) {
      return;
    }

    pullStartY = event.touches[0].clientY;
    pullDistance = 0;
    pullActive = false;
  },
  { passive: true }
);

canvasContainer.addEventListener(
  "touchmove",
  (event) => {
    if (pullStartY === null) return;

    if (event.touches.length !== 1) {
      pullStartY = null;
      pullActive = false;
      resetPullUI();
      return;
    }

    const dy = event.touches[0].clientY - pullStartY;

    if (dy <= 0 || window.scrollY > 0) {
      pullStartY = null;
      pullActive = false;
      resetPullUI();
      return;
    }

    pullActive = true;
    event.preventDefault();

    pullDistance = Math.min(MAX_PULL, dy * 0.55);
    setPullUI(pullDistance, pullDistance >= PULL_THRESHOLD);
  },
  { passive: false }
);

function endPull() {
  if (pullStartY === null) return;

  const shouldReset = pullActive && pullDistance >= PULL_THRESHOLD;

  pullStartY = null;
  pullDistance = 0;
  pullActive = false;

  if (shouldReset) {
    suppressCanvasClick = true;
    setTimeout(() => {
      suppressCanvasClick = false;
    }, 350);

    render();

    if (pullIndicator && pullText) {
      pullIndicator.classList.add("visible");
      pullIndicator.classList.remove("ready");
      pullIndicator.style.transform = "translate(-50%, 8px)";
      pullText.textContent = t("pull_done");
    }

    setTimeout(resetPullUI, 450);
  } else {
    resetPullUI();
  }
}

canvasContainer.addEventListener("touchend", endPull);
canvasContainer.addEventListener("touchcancel", endPull);

// ==============================
// 持久化缓存（设置 + 图片）
// ==============================

const PERSIST_KEY = "image-stitcher-persist-enabled";
const SETTINGS_KEY = "image-stitcher-settings";

const DB_NAME = "image-stitcher-db";
const DB_VERSION = 1;
const STORE_NAME = "state";
const IMAGE_STATE_KEY = "images";

let persistReady = false;
let persistSaveTimer = null;

function isPersistEnabled() {
  try {
    return localStorage.getItem(PERSIST_KEY) === "true";
  } catch {
    return false;
  }
}

function setPersistEnabled(enabled) {
  try {
    localStorage.setItem(PERSIST_KEY, String(enabled));
  } catch {
    // 忽略
  }

  if (persistEnabledInput) {
    persistEnabledInput.checked = enabled;
  }

  if (enabled) {
    if (persistReady) schedulePersistSave();
  } else {
    if (persistSaveTimer) {
      clearTimeout(persistSaveTimer);
      persistSaveTimer = null;
    }

    try {
      localStorage.removeItem(SETTINGS_KEY);
    } catch {
      // 忽略
    }

    clearImagesDB();
  }
}

if (persistEnabledInput) {
  persistEnabledInput.addEventListener("change", () => {
    setPersistEnabled(persistEnabledInput.checked);
  });
}

function openImageDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB not supported"));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveImagesToDB(items, order) {
  try {
    const db = await openImageDB();

    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(
        { items, selectedOrderIds: order },
        IMAGE_STATE_KEY
      );
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });

    db.close();
  } catch {
    // 隐私模式 / 配额不足时静默降级
  }
}

async function loadImagesFromDB() {
  try {
    const db = await openImageDB();

    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const request = tx.objectStore(STORE_NAME).get(IMAGE_STATE_KEY);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });

    db.close();
    return record;
  } catch {
    return null;
  }
}

async function clearImagesDB() {
  try {
    const db = await openImageDB();

    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(IMAGE_STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    db.close();
  } catch {
    // 忽略
  }
}

function serializePersistableImages() {
  const realImages = images.filter((image) => !image.isExample);

  const items = realImages
    .filter((image) => image.file && typeof image.file === "object")
    .map((image) => ({
      id: image.id,
      name: image.file.name || "image",
      file: image.file,
      selected: image.selected !== false,
    }));

  const validIds = new Set(items.map((item) => item.id));
  const order = selectedOrderIds.filter((id) => validIds.has(id));

  return { items, selectedOrderIds: order };
}

function saveSettingsNow() {
  if (!isPersistEnabled()) return;

  try {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ options, mode })
    );
  } catch {
    // 忽略
  }
}

function saveImagesNow() {
  if (!isPersistEnabled()) return;

  const payload = serializePersistableImages();

  if (payload.items.length === 0) {
    clearImagesDB();
    return;
  }

  saveImagesToDB(payload.items, payload.selectedOrderIds);
}

function persistSaveNow() {
  saveSettingsNow();
  saveImagesNow();
}

function schedulePersistSave() {
  if (!persistReady || !isPersistEnabled()) return;

  if (persistSaveTimer) {
    clearTimeout(persistSaveTimer);
  }

  persistSaveTimer = setTimeout(() => {
    persistSaveTimer = null;
    persistSaveNow();
  }, 350);
}

function sanitizeOptions(input) {
  const next = {};

  if (Number.isFinite(input.gap)) {
    next.gap = clamp(input.gap, LIMITS.gap);
  }
  if (Number.isFinite(input.baseSize)) {
    next.baseSize = clamp(input.baseSize, LIMITS.baseSize);
  }
  if (Number.isFinite(input.cellWidth)) {
    next.cellWidth = clamp(input.cellWidth, LIMITS.cellWidth);
  }
  if (Number.isFinite(input.cellHeight)) {
    next.cellHeight = clamp(input.cellHeight, LIMITS.cellHeight);
  }
  if (Number.isFinite(input.gridColumns)) {
    next.gridColumns = clamp(Math.round(input.gridColumns), LIMITS.gridColumns);
  }
  if (
    ["original", "1:1", "4:3", "3:4", "16:9", "9:16", "custom"].includes(
      input.ratio
    )
  ) {
    next.ratio = input.ratio;
  }

  if (Number.isFinite(input.customRatioW)) {
    next.customRatioW = clamp(input.customRatioW, LIMITS.customRatio);
  }

  if (Number.isFinite(input.customRatioH)) {
    next.customRatioH = clamp(input.customRatioH, LIMITS.customRatio);
  }
  if (["contain", "stretch", "cover"].includes(input.fit)) {
    next.fit = input.fit;
  }
  if (typeof input.bgColor === "string" && /^#[0-9a-fA-F]{6}$/.test(input.bgColor)) {
    next.bgColor = input.bgColor;
  }
  if (Number.isFinite(input.bgAlpha)) {
    next.bgAlpha = clamp(input.bgAlpha, LIMITS.alpha);
  }
  if (Number.isFinite(input.imgAlpha)) {
    next.imgAlpha = clamp(input.imgAlpha, LIMITS.alpha);
  }
  if (["png", "jpeg", "webp"].includes(input.exportFormat)) {
    next.exportFormat = input.exportFormat;
  }
  if (Number.isFinite(input.exportQuality)) {
    next.exportQuality = clamp(input.exportQuality, LIMITS.exportQuality);
  }

  return next;
}

async function restorePersistedState() {
  let settingsRestored = false;

  try {
    const raw = localStorage.getItem(SETTINGS_KEY);

    if (raw) {
      const data = JSON.parse(raw);

      if (data && data.options) {
        Object.assign(options, sanitizeOptions(data.options));
        settingsRestored = true;
      }

      if (data && ["horizontal", "vertical", "grid"].includes(data.mode)) {
        mode = data.mode;
        settingsRestored = true;
      }

      if (settingsRestored) {
        syncSettingsUI();

        layoutButtons.forEach((item) => {
          item.classList.toggle("active", item.dataset.mode === mode);
        });
      }
    }
  } catch {
    // 忽略
  }

  const record = await loadImagesFromDB();

  if (!record) {
    return { restoredImages: false, hadRecord: false, settingsRestored };
  }

  const items = Array.isArray(record.items) ? record.items : [];
  const restored = [];

  for (const item of items) {
    if (!item || !item.file) continue;

    let url = null;

    try {
      url = URL.createObjectURL(item.file);
      const img = new Image();
      img.src = url;
      await img.decode();

      restored.push({
        id: Number.isFinite(item.id) ? item.id : nextId++,
        file: item.file,
        url,
        img,
        selected: item.selected !== false,
      });
    } catch {
      if (url) URL.revokeObjectURL(url);
    }
  }

  if (restored.length === 0) {
    return { restoredImages: false, hadRecord: true, settingsRestored };
  }

  images = restored;

  const validIds = new Set(restored.map((image) => image.id));
  const savedOrder = Array.isArray(record.selectedOrderIds)
    ? record.selectedOrderIds
    : [];

  const imageById = new Map(restored.map((image) => [image.id, image]));
  const order = savedOrder.filter((id) => imageById.get(id)?.selected);

  restored.forEach((image) => {
    if (image.selected && !order.includes(image.id)) {
      order.push(image.id);
    }
  });

  selectedOrderIds = order;
  nextId = Math.max(nextId, ...restored.map((image) => image.id + 1));

  return { restoredImages: true, hadRecord: true, settingsRestored };
}

async function initPersist() {
  const enabled = isPersistEnabled();

  if (persistEnabledInput) {
    persistEnabledInput.checked = enabled;
  }

  if (!enabled) {
    persistReady = true;
    loadExamples();
    return;
  }

  const result = await restorePersistedState();
  persistReady = true;

  if (result.restoredImages) {
    render();
  } else if (result.hadRecord) {
    render();
  } else {
    if (result.settingsRestored) render();
    loadExamples();
  }
}

applyLanguage();

syncSettingsUI();
render();

initPersist();

if (window.location.protocol === "file:") {
  const offlineDownloadLink = document.querySelector("#offline-download-link");
  if (offlineDownloadLink) {
    offlineDownloadLink.hidden = true;
  }
}
