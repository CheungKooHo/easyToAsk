"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "cast",
  setup(__props) {
    const matter = common_vendor.ref("");
    const type = common_vendor.ref("");
    const canSubmit = common_vendor.computed(() => {
      return matter.value && matter.value.trim().length > 0 && type.value;
    });
    const getCurrentDateTime = () => {
      const now = /* @__PURE__ */ new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const hour = String(now.getHours()).padStart(2, "0");
      const minute = String(now.getMinutes()).padStart(2, "0");
      return {
        date: `${year}-${month}-${day}`,
        time: `${hour}:${minute}`
      };
    };
    const startPaiPan = () => {
      if (!canSubmit.value) {
        common_vendor.index.showToast({
          title: "请输入所问事项",
          icon: "none"
        });
        return;
      }
      const { date, time } = getCurrentDateTime();
      common_vendor.index.navigateTo({
        url: `/pages/qimen/result?matter=${encodeURIComponent(
          matter.value.trim()
        )}&type=${encodeURIComponent(type.value)}&date=${encodeURIComponent(
          date
        )}&time=${encodeURIComponent(time)}`
      });
    };
    return (_ctx, _cache) => {
      return {
        a: matter.value,
        b: common_vendor.o(($event) => matter.value = $event.detail.value),
        c: type.value === "dao" ? 1 : "",
        d: common_vendor.o(($event) => type.value = "dao"),
        e: type.value === "chai" ? 1 : "",
        f: common_vendor.o(($event) => type.value = "chai"),
        g: type.value === "zhi" ? 1 : "",
        h: common_vendor.o(($event) => type.value = "zhi"),
        i: !canSubmit.value,
        j: common_vendor.o(startPaiPan)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5083fcdf"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/qimen/cast.js.map
