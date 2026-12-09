(function () {
  "use strict";
  class QRGenerator {
    constructor(container) {
      this.container = container;
      this.instance = null;
      this.lastOptions = null;
    }
    isAvailable() { return typeof window.QRCodeStyling === "function"; }
    render(config) {
      if (!this.isAvailable()) throw new Error("The QR rendering library could not be loaded. Check your internet connection and refresh.");
      const options = {
        width: 600, height: 600, type: "svg", data: config.data,
        margin: 4, qrOptions: { errorCorrectionLevel: config.image ? "H" : "Q", mode: "Byte" },
        backgroundOptions: { color: "transparent" },
        dotsOptions: { color: config.colour, type: config.dotType },
        cornersSquareOptions: { color: config.colour, type: config.cornerType },
        cornersDotOptions: { color: config.colour, type: config.cornerDotType || config.cornerType },
        image: config.image || undefined,
        imageOptions: { crossOrigin: "anonymous", margin: 4, imageSize: config.imageSize || 0.22, hideBackgroundDots: true }
      };
      this.lastOptions = options;
      if (!this.instance) {
        this.instance = new QRCodeStyling(options);
        this.container.replaceChildren();
        this.instance.append(this.container);
      } else {
        this.instance.update(options);
      }
      return this.instance;
    }
    async download(config, size, filename) {
      if (!this.isAvailable()) throw new Error("QR rendering library is unavailable.");
      const options = {
        width: size, height: size, type: "canvas", data: config.data, margin: Math.max(4, Math.round(size * 0.02)),
        qrOptions: { errorCorrectionLevel: config.image ? "H" : "Q", mode: "Byte" },
        backgroundOptions: { color: "transparent" },
        dotsOptions: { color: config.colour, type: config.dotType },
        cornersSquareOptions: { color: config.colour, type: config.cornerType },
        cornersDotOptions: { color: config.colour, type: config.cornerDotType || config.cornerType },
        image: config.image || undefined,
        imageOptions: { crossOrigin: "anonymous", margin: Math.max(3, Math.round(size * 0.008)), imageSize: config.imageSize || 0.22, hideBackgroundDots: true }
      };
      const exportQr = new QRCodeStyling(options);
      await exportQr.download({ name: filename, extension: "png" });
    }
  }
  window.QRGenerator = QRGenerator;
})();