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

// 设置控件
const gapRange = document.querySelector("#gap-range");
const gapValue = document.querySelector("#gap-value");
const baseSizeInput = document.querySelector("#base-size");
const cellSizeInput = document.querySelector("#cell-size");
const gridColumnsInput = document.querySelector("#grid-columns");
const ratioSelect = document.querySelector("#ratio-select");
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

// 导出状态
let isExporting = false;

// 拼接参数
const options = {
  gap: 0,
  baseSize: 800,
  cellSize: 400,
  gridColumns: 3,
  ratio: "original",
  fit: "contain",
  bgColor: "#ffffff",
  bgAlpha: 1,
  imgAlpha: 1,
  exportFormat: "png",
  exportQuality: 0.92,
};

// Canvas 安全上限
const MAX_CANVAS_SIDE = 16384;
const MAX_CANVAS_AREA = 64_000_000;


// ==============================
// 1. 打开系统文件选择器
// ==============================

uploadButton.addEventListener("click", () => {
  fileInput.click();
});


// ==============================
// 2. 读取图片并打开网页选择器
// ==============================

fileInput.addEventListener("change", async (event) => {
  const files = Array.from(event.target.files);

  fileInput.value = "";

  if (files.length === 0) return;

  candidates = [];
  selectionOrder = [];
  lastClickedIndex = null;

  uploadButton.disabled = true;
  const originalText = uploadButton.textContent;
  uploadButton.textContent = "读取中…";

  try {
    const results = await Promise.all(
      files.map(async (file) => {
        if (!file.type.startsWith("image/")) {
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
          return null;
        }
      })
    );

    candidates = results.filter(Boolean);
    selectionOrder = candidates.map((_, index) => index);

    if (candidates.length === 0) return;

    renderPicker();
    pickerDialog.showModal();
  } finally {
    uploadButton.disabled = false;
    uploadButton.textContent = originalText;
  }
});


// ==============================
// 3. 绘制网页图片选择器
// ==============================

function renderPicker() {
  pickerGrid.innerHTML = "";

  pickerCount.textContent = `已选择 ${selectionOrder.length} 张`;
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
// 4. 点击图片：选择或取消选择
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
// 5. 全选和清空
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
// 6. 取消选择和清理临时图片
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
// 7. 确认选择，正式导入图片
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
// 8. 布局切换
// ==============================

layoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    document.body.dataset.mode = mode;

    layoutButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    drawCanvas();
  });
});


// ==============================
// 9. 设置控件
// ==============================

function syncSettingsUI() {
  document.body.dataset.mode = mode;

  gapRange.value = options.gap;
  gapValue.textContent = `${options.gap} px`;

  baseSizeInput.value = options.baseSize;
  cellSizeInput.value = options.cellSize;
  gridColumnsInput.value = options.gridColumns;

  ratioSelect.value = options.ratio;
  fitSelect.value = options.fit;

  bgColorInput.value = options.bgColor;
  bgAlphaRange.value = Math.round((1 - options.bgAlpha) * 100);
  bgAlphaValue.textContent = `${bgAlphaRange.value}%`;

  imgAlphaRange.value = Math.round((1 - options.imgAlpha) * 100);
  imgAlphaValue.textContent = `${imgAlphaRange.value}%`;

  exportQualityRange.value = Math.round(options.exportQuality * 100);
  exportQualityValue.textContent = `${exportQualityRange.value}%`;

  clearConfirmEnabled.checked = isClearConfirmEnabled();

  setupExportFormatSupport();
  updateExportUI();
}

gapRange.addEventListener("input", () => {
  options.gap = Number(gapRange.value) || 0;
  gapValue.textContent = `${options.gap} px`;
  drawCanvas();
});

baseSizeInput.addEventListener("input", () => {
  if (baseSizeInput.value === "") return;

  const value = Number(baseSizeInput.value);
  if (!Number.isFinite(value)) return;

  options.baseSize = Math.min(4000, Math.max(100, value));
  drawCanvas();
});

baseSizeInput.addEventListener("change", () => {
  baseSizeInput.value = options.baseSize;
});

cellSizeInput.addEventListener("input", () => {
  if (cellSizeInput.value === "") return;

  const value = Number(cellSizeInput.value);
  if (!Number.isFinite(value)) return;

  options.cellSize = Math.min(2000, Math.max(80, value));
  drawCanvas();
});

cellSizeInput.addEventListener("change", () => {
  cellSizeInput.value = options.cellSize;
});

gridColumnsInput.addEventListener("input", () => {
  if (gridColumnsInput.value === "") return;

  const value = Number(gridColumnsInput.value);
  if (!Number.isFinite(value)) return;

  options.gridColumns = Math.min(10, Math.max(1, Math.round(value)));
  drawCanvas();
});

gridColumnsInput.addEventListener("change", () => {
  gridColumnsInput.value = options.gridColumns;
});

ratioSelect.addEventListener("change", () => {
  options.ratio = ratioSelect.value;
  drawCanvas();
});

fitSelect.addEventListener("change", () => {
  options.fit = fitSelect.value;
  drawCanvas();
});

bgColorInput.addEventListener("input", () => {
  options.bgColor = bgColorInput.value;
  drawCanvas();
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

function buildExportSource(format) {
  const mimeMap = {
    png: "image/png",
    jpeg: "image/jpeg",
    webp: "image/webp",
  };
  const mime = mimeMap[format] || "image/png";

  if (format !== "jpeg") {
    return { source: canvas, mime };
  }

  const temp = document.createElement("canvas");
  temp.width = canvas.width;
  temp.height = canvas.height;

  const tctx = temp.getContext("2d");
  tctx.fillStyle = options.bgColor || "#ffffff";
  tctx.fillRect(0, 0, temp.width, temp.height);
  tctx.drawImage(canvas, 0, 0);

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
  const { source, mime } = buildExportSource(format);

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

function canExportMime(mime) {
  const testCanvas = document.createElement("canvas");
  testCanvas.width = 1;
  testCanvas.height = 1;
  return testCanvas.toDataURL(mime).startsWith(`data:${mime}`);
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
    exportButton.textContent = `导出 ${labels[options.exportFormat] || "PNG"}`;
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
  drawCanvas();
});

imgAlphaRange.addEventListener("input", () => {
  options.imgAlpha = 1 - Number(imgAlphaRange.value) / 100;
  imgAlphaValue.textContent = `${imgAlphaRange.value}%`;
  drawCanvas();
});


// ==============================
// 10. 图片条：删除、拖拽排序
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

  const item = event.target.closest(".image-item");
  if (!item) return;

  const id = Number(item.dataset.id);
  const image = images.find((img) => img.id === id);

  if (image) {
    openLightbox(image.url, image.file.name, false);
  }
});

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

  const fromIndex = selectedOrderIds.indexOf(dragId);
  if (fromIndex === -1) return;

  const isRow = getComputedStyle(imageList).flexDirection === "row";
  const rect = target.getBoundingClientRect();
  const insertAfter = isRow
    ? event.clientX > rect.left + rect.width / 2
    : event.clientY > rect.top + rect.height / 2;

  const [movedId] = selectedOrderIds.splice(fromIndex, 1);

  let insertIndex = selectedOrderIds.indexOf(targetId);
  if (insertIndex === -1) insertIndex = selectedOrderIds.length;
  if (insertAfter) insertIndex += 1;

  selectedOrderIds.splice(insertIndex, 0, movedId);

  dragId = null;
  render();
});


// ==============================
// 11. 更新界面
// ==============================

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

  render();
}

function requestClearAll() {
  if (images.length === 0) return;

  if (!isClearConfirmEnabled()) {
    clearAllImages();
    return;
  }

  clearConfirmText.textContent = `将移除 ${images.length} 张图片，操作不可撤销。`;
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
      ? `共 ${images.length} 张`
      : `共 ${images.length} 张 · 已选 ${activeImages.length} 张`;

  manageClear.disabled = images.length === 0;

  if (images.length === 0) {
    manageGrid.innerHTML = '<p class="empty-message">还没有图片</p>';
    return;
  }

  images.forEach((image) => {
    const number = selectedOrderIds.indexOf(image.id) + 1;
    const selected = number > 0;

    const item = document.createElement("div");
    item.className = "manage-item";
    item.dataset.id = image.id;
    item.title = image.file.name;
    item.setAttribute("aria-pressed", String(selected));

    if (selected) {
      item.classList.add("selected");
    } else {
      item.classList.add("unselected");
    }

    const thumbnail = document.createElement("img");
    thumbnail.src = image.url;
    thumbnail.alt = image.file.name;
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
    deleteButton.title = "删除";
    deleteButton.textContent = "✕";
    item.appendChild(deleteButton);

    manageGrid.appendChild(item);
  });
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

  const id = Number(item.dataset.id);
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
});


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
        file: { name: `示例 ${index + 1}` },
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

function getActiveImages() {
  return selectedOrderIds
    .map((id) => images.find((image) => image.id === id))
    .filter(Boolean);
}

function renderList() {
  imageList.innerHTML = "";

  const activeImages = getActiveImages();

  imageCount.textContent =
    activeImages.length === images.length
      ? `${images.length} 张`
      : `${activeImages.length} / ${images.length} 张`;

  if (images.length === 0) {
    imageList.innerHTML = '<p class="empty-message">还没有图片</p>';
    return;
  }

  if (activeImages.length === 0) {
    imageList.innerHTML = '<p class="empty-message">没有选中的图片</p>';
    return;
  }

  activeImages.forEach((image, index) => {
    const item = document.createElement("div");
    item.className = "image-item";
    item.dataset.id = image.id;
    item.draggable = true;
    item.title = image.file.name;

    const indexBadge = document.createElement("span");
    indexBadge.className = "image-index";
    indexBadge.textContent = index + 1;

    const thumbnail = document.createElement("img");
    thumbnail.src = image.url;
    thumbnail.alt = image.file.name;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "thumb-delete";
    deleteButton.dataset.action = "delete";
    deleteButton.title = "删除";
    deleteButton.textContent = "✕";

    item.append(indexBadge, thumbnail, deleteButton);
    imageList.appendChild(item);
  });
}


// ==============================
// 12. Canvas 图片拼接
// ==============================

function parseRatio(value) {
  if (value === "original") return null;

  const [w, h] = value.split(":").map(Number);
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
    const cellW = options.cellSize;
    const cellH = ratio ? cellW / ratio : cellW;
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

function drawCanvas() {
  clearQualityPreview();

  const activeImages = getActiveImages();

  if (activeImages.length === 0) {
    canvas.width = 0;
    canvas.height = 0;
    canvas.style.display = "none";
    canvasEmpty.style.display = "block";
    canvasEmpty.textContent =
      images.length === 0
        ? "添加图片后，这里会显示拼接结果。"
        : "没有选中的图片，在管理里点选图片。";
    previewSize.textContent = images.length === 0 ? "等待图片" : "没有选中";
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

  canvas.width = Math.max(1, Math.ceil(layout.width * scale));
  canvas.height = Math.max(1, Math.ceil(layout.height * scale));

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

  const scaledNote = scale < 1 ? "（已自动缩小）" : "";
  previewSize.textContent = `${canvas.width} × ${canvas.height} px${scaledNote}`;

  exportButton.disabled = isExporting || getActiveImages().length === 0;
  updateExportUI();
  updatePreviewDisplay();
}


// ==============================
// 13. 导出 PNG, JPEG 等格式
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
  exportButton.textContent = "导出中…";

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
        alert("导出失败：画布尺寸过大，请减少图片数量或调小尺寸。");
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
// 14. 主题（跟随系统 / 浅色 / 深色）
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
const THEME_NAMES = {
  auto: "跟随系统",
  light: "浅色",
  dark: "深色",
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
  themeToggle.title = `主题：${THEME_NAMES[themeMode]}${
    themeMode === "auto"
      ? `（当前${effective === "dark" ? "深色" : "浅色"}）`
      : ""
  }`;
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
// 15. 预览显示尺寸（极端比例最小 1/2）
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
// 16. 灯箱（主预览 / 单张缩略图）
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

function openLightbox(src, title, isTemp) {
  if (lightboxState.tempUrl) {
    URL.revokeObjectURL(lightboxState.tempUrl);
    lightboxState.tempUrl = null;
  }

  lightboxTitle.textContent = title || "预览";
  lightboxImg.src = src;

  if (isTemp) {
    lightboxState.tempUrl = src;
  }

  lightboxState.pointers.clear();
  lightboxState.dragging = false;

  lightbox.showModal();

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

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    openLightbox(url, "拼接结果预览", true);
  }, "image/png");
});

// ==============================
// 17. 下拉复位预览（触摸）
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
  pullText.textContent = ready ? "松开复位预览" : "下拉复位预览";
}

function resetPullUI() {
  if (!pullIndicator || !pullText) return;

  pullIndicator.classList.remove("visible", "ready");
  pullIndicator.style.transform = "";
  pullText.textContent = "下拉复位预览";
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
      pullText.textContent = "预览已复位";
    }

    setTimeout(resetPullUI, 450);
  } else {
    resetPullUI();
  }
}

canvasContainer.addEventListener("touchend", endPull);
canvasContainer.addEventListener("touchcancel", endPull);

syncSettingsUI();
render();

loadExamples();

if (window.location.protocol === "file:") {
  const offlineDownloadLink = document.querySelector("#offline-download-link");
  if (offlineDownloadLink) {
    offlineDownloadLink.hidden = true;
  }
}
