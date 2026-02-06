"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/welcome/welcome.js";
  "./pages/index/index.js";
  "./pages/liuyao/cast.js";
  "./pages/liuyao/result.js";
  "./pages/liuyao/analysis.js";
  "./pages/gua64/cast.js";
  "./pages/gua64/result.js";
  "./pages/gua64/analysis.js";
  "./pages/bazi/cast.js";
  "./pages/bazi/result.js";
  "./pages/bazi/analysis.js";
  "./pages/qimen/cast.js";
  "./pages/qimen/result.js";
  "./pages/qimen/analysis.js";
}
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:4", "App Launch");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:7", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:10", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
