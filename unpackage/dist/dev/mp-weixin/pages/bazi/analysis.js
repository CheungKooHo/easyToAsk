"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_aiExplain = require("../../utils/aiExplain.js");
const utils_markdown = require("../../utils/markdown.js");
const _sfc_main = {
  __name: "analysis",
  setup(__props) {
    const baziInfo = common_vendor.ref({
      year: "",
      month: "",
      day: "",
      hour: ""
    });
    const explainText = common_vendor.ref("");
    const htmlContent = common_vendor.computed(() => {
      if (!explainText.value)
        return "";
      return utils_markdown.markdownToHtml(explainText.value);
    });
    common_vendor.onLoad((query) => {
      try {
        const dataStr = decodeURIComponent(query.data || "{}");
        const data = JSON.parse(dataStr);
        if (!data.year || !data.month || !data.day || !data.hour) {
          common_vendor.index.showToast({
            title: "八字数据错误",
            icon: "none"
          });
          return;
        }
        baziInfo.value = {
          year: data.year,
          month: data.month,
          day: data.day,
          hour: data.hour
        };
        utils_aiExplain.explainBazi(data).then((text) => {
          explainText.value = text;
        }).catch((err) => {
          common_vendor.index.__f__("error", "at pages/bazi/analysis.vue:91", "解析失败", err);
          let errorMsg = "解析失败，请稍后重试";
          if (err.message && err.message.includes("超时")) {
            errorMsg = "请求超时，AI 响应较慢，请稍后重试";
          } else if (err.message && err.message.includes("未关联服务空间")) {
            errorMsg = "请先在 HBuilderX 中关联 uniCloud 服务空间";
          } else if (err.message) {
            errorMsg = err.message;
          }
          common_vendor.index.showToast({
            title: errorMsg,
            icon: "none",
            duration: 3e3
          });
          explainText.value = "解析服务暂时不可用，请稍后重试。";
        }).finally(() => {
          common_vendor.index.hideLoading();
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/bazi/analysis.vue:113", "页面加载错误", error);
        common_vendor.index.showToast({
          title: "数据解析失败",
          icon: "none"
        });
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(baziInfo.value.year),
        b: common_vendor.t(baziInfo.value.month),
        c: common_vendor.t(baziInfo.value.day),
        d: common_vendor.t(baziInfo.value.hour),
        e: !explainText.value
      }, !explainText.value ? {} : {
        f: htmlContent.value
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-83a3432c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/bazi/analysis.js.map
