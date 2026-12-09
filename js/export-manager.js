(function () {
  "use strict";
  window.QRExportManager = {
    sizes: [100, 500, 1000, 2000],
    async export(generator, config, size, name) {
      const numericSize = Number(size);
      if (!this.sizes.includes(numericSize)) throw new Error("Please choose one of the available export sizes.");
      await generator.download(config, numericSize, window.QRValidators.safeFilename(name));
    }
  };
})();