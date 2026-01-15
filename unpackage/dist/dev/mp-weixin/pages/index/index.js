"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const go = (type) => {
      if (type === "liuyao") {
        common_vendor.index.navigateTo({ url: "/pages/liuyao/cast" });
      } else if (type === "gua64") {
        common_vendor.index.navigateTo({ url: "/pages/gua64/cast" });
      } else if (type === "bazi") {
        common_vendor.index.navigateTo({ url: "/pages/bazi/cast" });
      } else if (type === "qimen") {
        common_vendor.index.navigateTo({ url: "/pages/qimen/cast" });
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => go("liuyao")),
        b: common_vendor.o(($event) => go("gua64")),
        c: common_vendor.o(($event) => go("bazi")),
        d: common_vendor.o(($event) => go("qimen"))
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
