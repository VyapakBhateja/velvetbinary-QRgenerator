(function () {
  "use strict";
  const svg = (body) => '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect x="5" y="5" width="118" height="118" rx="30" fill="#fff"/>' + body + '</svg>';
  const stroke = 'fill="none" stroke="#171717" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';
  const icons = {
    web: svg('<circle cx="64" cy="64" r="36" ' + stroke + '/><path d="M28 64h72M64 28c-20 20-20 52 0 72M64 28c20 20 20 52 0 72" ' + stroke + '/>'),
    shop: svg('<path d="M30 48h68l-6 54H36zM25 48l9-23h60l9 23M48 48V37a16 16 0 0 1 32 0v11" ' + stroke + '/>'),
    social: svg('<rect x="27" y="27" width="74" height="74" rx="23" ' + stroke + '/><circle cx="64" cy="64" r="17" ' + stroke + '/><circle cx="87" cy="42" r="5" fill="#171717"/>'),
    location: svg('<path d="M101 56c0 27-37 56-37 56S27 83 27 56a37 37 0 1 1 74 0z" ' + stroke + '/><circle cx="64" cy="56" r="12" ' + stroke + '/>')
  };
  window.QRStickerLibrary = {
    keys: Object.keys(icons),
    getDataUrl(key) {
      if (!icons[key]) return null;
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(icons[key]);
    }
  };
})();