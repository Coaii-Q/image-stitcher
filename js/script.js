const fileInput = document.querySelector("#file-input");
const uploadButton = document.querySelector("#upload-button");
const imageList = document.querySelector("#image-list");
const imageCount = document.querySelector("#image-count");
const canvas = document.querySelector("#preview-canvas");
const ctx = canvas.getContext("2d");
const canvasEmpty = document.querySelector("#canvas-empty");
const previewSize = document.querySelector("#preview-size");
const exportButton = document.querySelector("#export-button");
const layoutButtons = document.querySelectorAll(".layout-button");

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
let mode = "horizontal";
let nextId = 0;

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

  // 清空上一次的临时选择
  candidates = [];
  selectionOrder = [];
  lastClickedIndex = null;

  uploadButton.disabled = true;
  const originalText = uploadButton.textContent;
  uploadButton.textContent = "读取中…";

  try {
    // 并行读取图片，保持原始文件顺序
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

    // 默认全部选中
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

  // Shift + 点击：连续选择一段图片
  if (event.shiftKey && lastClickedIndex !== null) {
    const start = Math.min(lastClickedIndex, index);
    const end = Math.max(lastClickedIndex, index);

    for (let i = start; i <= end; i++) {
      if (!selectionOrder.includes(i)) {
        selectionOrder.push(i);
      }
    }
  } else {
    // 普通点击：切换单张图片的选择状态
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

// 按 Escape 也会取消
pickerDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePicker();
});


// ==============================
// 7. 确认选择，正式导入图片
// ==============================

pickerConfirm.addEventListener("click", () => {
  const selectedCandidates = new Set(selectionOrder);

  // 按照选择顺序导入
  selectionOrder.forEach((index) => {
    const candidate = candidates[index];

    images.push({
      id: nextId++,
      file: candidate.file,
      url: candidate.url,
      img: candidate.img,
    });
  });

  // 未选中的图片释放内存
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
  bgAlphaRange.value = Math.round(options.bgAlpha * 100);
  bgAlphaValue.textContent = `${bgAlphaRange.value}%`;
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

bgAlphaRange.addEventListener("input", () => {
  options.bgAlpha = 1 - Number(bgAlphaRange.value) / 100;
  bgAlphaValue.textContent = `${bgAlphaRange.value}%`;
  drawCanvas();
});


// ==============================
// 10. 图片列表：排序、删除、拖拽
// ==============================

imageList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const item = button.closest(".image-item");
  if (!item) return;

  const index = images.findIndex(
    (image) => image.id === Number(item.dataset.id)
  );

  if (index === -1) return;

  if (button.dataset.action === "up" && index > 0) {
    [images[index - 1], images[index]] =
      [images[index], images[index - 1]];
  }

  if (
    button.dataset.action === "down" &&
    index < images.length - 1
  ) {
    [images[index + 1], images[index]] =
      [images[index], images[index + 1]];
  }

  if (button.dataset.action === "delete") {
    URL.revokeObjectURL(images[index].url);
    images.splice(index, 1);
  }

  render();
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

  const fromIndex = images.findIndex((image) => image.id === dragId);
  if (fromIndex === -1) return;

  const rect = target.getBoundingClientRect();
  const insertAfter = event.clientY > rect.top + rect.height / 2;

  const [moved] = images.splice(fromIndex, 1);

  let insertIndex = images.findIndex((image) => image.id === targetId);
  if (insertIndex === -1) insertIndex = images.length;
  if (insertAfter) insertIndex += 1;

  images.splice(insertIndex, 0, moved);

  dragId = null;
  render();
});


// ==============================
// 11. 更新界面
// ==============================

function render() {
  renderList();
  drawCanvas();
}

function renderList() {
  imageList.innerHTML = "";
  imageCount.textContent = `${images.length} 张图片`;

  if (images.length === 0) {
    imageList.innerHTML =
      '<p class="empty-message">还没有图片，先添加几张吧。</p>';
    return;
  }

  images.forEach((image, index) => {
    const item = document.createElement("div");
    item.className = "image-item";
    item.dataset.id = image.id;
    item.draggable = true;

    const indexBadge = document.createElement("span");
    indexBadge.className = "image-index";
    indexBadge.textContent = index + 1;

    const thumbnail = document.createElement("img");
    thumbnail.src = image.url;
    thumbnail.alt = "";

    const name = document.createElement("span");
    name.className = "image-name";
    name.textContent = image.file.name;

    const actions = document.createElement("div");
    actions.className = "image-actions";

    actions.innerHTML = `
      <button data-action="up" type="button" ${index === 0 ? "disabled" : ""}>↑</button>
      <button data-action="down" type="button" ${index === images.length - 1 ? "disabled" : ""}>↓</button>
      <button data-action="delete" class="delete-button" type="button">删除</button>
    `;

    item.append(indexBadge, thumbnail, name, actions);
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

  let width = 0;
  let height = 0;

  if (mode === "horizontal") {
    let x = 0;
    let maxHeight = 0;

    images.forEach(({ img }) => {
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

    images.forEach(({ img }) => {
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
    // 网格
    const cols = Math.min(options.gridColumns, images.length);
    const cellW = options.cellSize;
    const cellH = ratio ? cellW / ratio : cellW;
    const rows = Math.ceil(images.length / cols);

    images.forEach(({ img }, index) => {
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

  // contain：完整显示，居中留白
  const scale = Math.min(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;

  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawCanvas() {
  if (images.length === 0) {
    canvas.width = 0;
    canvas.height = 0;
    canvas.style.display = "none";
    canvasEmpty.style.display = "block";
    previewSize.textContent = "等待图片";
    exportButton.disabled = true;
    return;
  }

  const layout = computeLayout();

  // 防止超过浏览器 Canvas 上限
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

  layout.items.forEach(({ img, x, y, w, h }) => {
    drawImageFit(img, x, y, w, h, options.fit);
  });

  canvas.style.display = "block";
  canvasEmpty.style.display = "none";

  const scaledNote = scale < 1 ? "（已自动缩小）" : "";
  previewSize.textContent = `${canvas.width} × ${canvas.height} px${scaledNote}`;

  exportButton.disabled = isExporting;
}


// ==============================
// 13. 导出 PNG（唯一文件名）
// ==============================

function createUniqueFilename() {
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

  return `image-stitcher-${stamp}-${random}.png`;
}

exportButton.addEventListener("click", () => {
  if (isExporting) return;

  isExporting = true;
  exportButton.disabled = true;

  const originalText = exportButton.textContent;
  exportButton.textContent = "导出中…";

  canvas.toBlob((blob) => {
    isExporting = false;
    exportButton.disabled = images.length === 0;
    exportButton.textContent = originalText;

    if (!blob) {
      alert("导出失败：画布尺寸过大，请减少图片数量或调小尺寸。");
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = createUniqueFilename();
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, "image/png");
});


// ==============================
// 14. 初始化
// ==============================

syncSettingsUI();
render();
