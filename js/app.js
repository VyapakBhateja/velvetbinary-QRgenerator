(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const state = { url: "", name: "", sticker: "none", dot: "square", corner: "square", colour: "#171717", stickerSize: 22 };
  const preview = $("qr-preview");
  const generator = new QRGenerator(preview);
  let renderTimer = null;

  function currentConfig() {
    const validation = QRValidators.normalizeUrl(state.url);
    return {
      data: validation.valid ? validation.value : "",
      colour: state.colour,
      dotType: state.dot === "rounded" ? "rounded" : state.dot === "dots" ? "dots" : "square",
      cornerType: state.corner,
      cornerDotType: state.corner === "extra-rounded" ? "dot" : state.corner,
      image: state.sticker === "none" ? null : QRStickerLibrary.getDataUrl(state.sticker),
      imageSize: state.stickerSize / 100
    };
  }
  function setPressed(container, selector, attribute, value) {
    container.querySelectorAll(selector).forEach((button) => {
      const active = button.dataset[attribute] === value;
      button.classList.toggle("active", active);
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function showError(message) { $("url-error").textContent = message || ""; }
  function updatePreview() {
    const validation = QRValidators.normalizeUrl(state.url);
    $("empty-state")?.remove();
    if (!state.url.trim()) {
      generator.instance = null;
      preview.replaceChildren();
      preview.innerHTML = '<div class="empty-state" id="empty-state"><span class="empty-icon">⌗</span><strong>Your QR will appear here</strong><span>Enter a link to get started</span></div>';
      $("download-button").disabled = true;
      showError("");
      return;
    }
    if (!validation.valid) {
      generator.instance = null;
      preview.replaceChildren();
      preview.innerHTML = '<div class="empty-state" id="empty-state"><span class="empty-icon">↗</span><strong>Almost there</strong><span>Check the link and try again</span></div>';
      $("download-button").disabled = true;
      showError(validation.message);
      return;
    }
    showError("");
    try {
      generator.render(currentConfig());
      $("download-button").disabled = false;
      $("preview-name").textContent = state.name.trim() || "Your QR code";
    } catch (error) {
      $("download-button").disabled = true;
      $("export-error").textContent = error.message;
    }
  }
  function scheduleRender() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(updatePreview, 140);
  }

  $("destination").addEventListener("input", (event) => { state.url = event.target.value; scheduleRender(); });
  $("destination").addEventListener("blur", () => {
    const normalized = QRValidators.normalizeUrl(state.url);
    if (normalized.valid && state.url.trim()) {
      state.url = normalized.value;
      $("destination").value = normalized.value;
      scheduleRender();
    }
  });
  $("qr-name").addEventListener("input", (event) => {
    state.name = event.target.value;
    $("preview-name").textContent = state.name.trim() || "Your QR code";
  });

  $("sticker-options").addEventListener("click", (event) => {
    const button = event.target.closest("[data-sticker]");
    if (!button) return;
    state.sticker = button.dataset.sticker;
    setPressed($("sticker-options"), ".sticker-option", "sticker", state.sticker);
    $("sticker-size-group").hidden = state.sticker === "none";
    scheduleRender();
  });
  $("dot-options").addEventListener("click", (event) => {
    const button = event.target.closest("[data-dot]");
    if (!button) return;
    state.dot = button.dataset.dot;
    setPressed($("dot-options"), "button", "dot", state.dot);
    scheduleRender();
  });
  $("corner-options").addEventListener("click", (event) => {
    const button = event.target.closest("[data-corner]");
    if (!button) return;
    state.corner = button.dataset.corner;
    setPressed($("corner-options"), "button", "corner", state.corner);
    scheduleRender();
  });
  $("colour-swatches").addEventListener("click", (event) => {
    const button = event.target.closest("[data-colour]");
    if (!button) return;
    state.colour = button.dataset.colour;
    $("qr-colour").value = state.colour;
    $("hex-value").textContent = state.colour.toUpperCase();
    setPressed($("colour-swatches"), ".swatch", "colour", state.colour);
    scheduleRender();
  });
  $("qr-colour").addEventListener("input", (event) => {
    state.colour = event.target.value;
    $("hex-value").textContent = state.colour.toUpperCase();
    setPressed($("colour-swatches"), ".swatch", "colour", state.colour);
    scheduleRender();
  });
  $("sticker-size").addEventListener("input", (event) => {
    state.stickerSize = Number(event.target.value);
    $("sticker-size-value").textContent = state.stickerSize + "%";
    scheduleRender();
  });
  $("download-button").addEventListener("click", async () => {
    const button = $("download-button");
    const validation = QRValidators.normalizeUrl(state.url);
    if (!validation.valid) { showError(validation.message); return; }
    button.disabled = true;
    button.innerHTML = "<span>…</span> Preparing your PNG";
    $("export-error").textContent = "";
    try {
      await QRExportManager.export(generator, currentConfig(), $("export-size").value, state.name);
    } catch (error) {
      $("export-error").textContent = error.message || "Could not export this QR code. Please try again.";
    } finally {
      button.disabled = false;
      button.innerHTML = "<span>↓</span> Download transparent PNG";
    }
  });

  if (!generator.isAvailable()) {
    $("export-error").textContent = "The QR library could not load. Please check your internet connection and refresh.";
  }
  updatePreview();
})();