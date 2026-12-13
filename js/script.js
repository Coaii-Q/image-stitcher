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

let images = [];
let mode = "horizontal";
let nextId = 0;

uploadButton.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", async (event) => {
  const files = Array.from(event.target.files);

  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;

    const url = URL.createObjectURL(file);
    const img = new Image();

    img.src = url;

    try {
      await img.decode();

      images.push({
        id: nextId++,
        file,
        url,
        img
      });
    } catch {
      URL.revokeObjectURL(url);
    }
  }

  fileInput.value = "";
  render();
});

layoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;

    layoutButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    render();
  });
});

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

  if (button.dataset.action === "down" && index < images.length - 1) {
    [images[index + 1], images[index]] =
      [images[index], images[index + 1]];
  }

  if (button.dataset.action === "delete") {
    URL.revokeObjectURL(images[index].url);
    images.splice(index, 1);
  }

  render();
});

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

    const thumbnail = document.createElement("img");
    thumbnail.src = image.url;
    thumbnail.alt = "";

    const name = document.createElement("span");
    name.className = "image-name";
    name.textContent = image.file.name;

    const actions = document.createElement("div");
    actions.className = "image-actions";

    actions.innerHTML = `
      <button data-action="up" ${index === 0 ? "disabled" : ""}>↑</button>
      <button data-action="down" ${index === images.length - 1 ? "disabled" : ""}>↓</button>
      <button data-action="delete" class="delete-button">删除</button>
    `;

    item.append(thumbnail, name, actions);
    imageList.appendChild(item);
  });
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

  const gap = 12;
  const baseSize = 800;

  let width = 0;
  let height = 0;

  const sizes = images.map(({ img }) => {
    if (mode === "horizontal") {
      const w = baseSize * img.width / img.height;
      return { width: w, height: baseSize };
    }

    const h = baseSize * img.height / img.width;
    return { width: baseSize, height: h };
  });

  if (mode === "horizontal") {
    width = sizes.reduce((sum, size) => sum + size.width, 0)
      + gap * (images.length - 1);
    height = baseSize;
  } else {
    width = baseSize;
    height = sizes.reduce((sum, size) => sum + size.height, 0)
      + gap * (images.length - 1);
  }

  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let offset = 0;

  images.forEach(({ img }, index) => {
    const size = sizes[index];

    ctx.drawImage(img, offset, 0, size.width, size.height);

    if (mode === "horizontal") {
      offset += size.width + gap;
    } else {
      offset += size.height + gap;
      // 纵向布局时，图片居中排列
    }
  });

  if (mode === "vertical") {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    offset = 0;

    images.forEach(({ img }, index) => {
      const size = sizes[index];
      const x = (width - size.width) / 2;

      ctx.drawImage(img, x, offset, size.width, size.height);
      offset += size.height + gap;
    });
  }

  canvas.style.display = "block";
  canvasEmpty.style.display = "none";
  previewSize.textContent = `${canvas.width} × ${canvas.height} px`;
  exportButton.disabled = false;
}

exportButton.addEventListener("click", () => {
  canvas.toBlob((blob) => {
    if (!blob) return;

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "image-stitcher.png";
    link.click();

    URL.revokeObjectURL(url);
  }, "image/png");
});
