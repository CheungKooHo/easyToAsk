"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_aiExplain = require("../../utils/aiExplain.js");
const utils_markdown = require("../../utils/markdown.js");
const _sfc_main = {
  __name: "analysis",
  setup(__props) {
    const qimenInfo = common_vendor.ref({
      juText: ""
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
        if (!data.juText) {
          common_vendor.index.showToast({
            title: "奇门数据错误",
            icon: "none"
          });
          return;
        }
        qimenInfo.value = {
          juText: data.juText
        };
        utils_aiExplain.explainQimen(data).then((text) => {
          explainText.value = text;
        }).catch((err) => {
          common_vendor.index.__f__("error", "at pages/qimen/analysis.vue:77", "解析失败", err);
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
        common_vendor.index.__f__("error", "at pages/qimen/analysis.vue:99", "页面加载错误", error);
        common_vendor.index.showToast({
          title: "数据解析失败",
          icon: "none"
        });
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(qimenInfo.value.juText),
        b: !explainText.value
      }, !explainText.value ? {} : {
        c: htmlContent.value
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-bb9607cb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/qimen/analysis.js.map
