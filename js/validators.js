(function () {
  "use strict";
  window.QRValidators = {
    normalizeUrl(value) {
      const raw = String(value || "").trim();
      if (!raw) return { valid: false, message: "Add a destination link to create your QR code." };
      const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : "https://" + raw;
      try {
        const parsed = new URL(candidate);
        if (!["http:", "https:"].includes(parsed.protocol)) {
          return { valid: false, message: "Please use an HTTP or HTTPS link." };
        }
        if (!parsed.hostname || !parsed.hostname.includes(".")) {
          return { valid: false, message: "That doesn't look like a complete web address." };
        }
        return { valid: true, value: parsed.href };
      } catch (_) {
        return { valid: false, message: "Please enter a valid web address." };
      }
    },
    safeFilename(value) {
      const name = String(value || "my-qr-code").trim()
        .replace(/[^a-z0-9-_]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 60);
      return name || "my-qr-code";
    }
  };
})();