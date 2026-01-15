"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_aiExplain = require("../../utils/aiExplain.js");
const utils_markdown = require("../../utils/markdown.js");
const _sfc_main = {
  __name: "analysis",
  setup(__props) {
    const matter = common_vendor.ref("");
    const yaos = common_vendor.ref([]);
    const guaName = common_vendor.ref("");
    const explainText = common_vendor.ref("");
    const htmlContent = common_vendor.computed(() => {
      if (!explainText.value)
        return "";
      return utils_markdown.markdownToHtml(explainText.value);
    });
    common_vendor.onLoad((query) => {
      try {
        matter.value = decodeURIComponent(query.matter || "");
        guaName.value = decodeURIComponent(query.guaName || "");
        yaos.value = JSON.parse(query.yao || "[]");
        const upperGuaName = decodeURIComponent(query.upperGua || "");
        const lowerGuaName = decodeURIComponent(query.lowerGua || "");
        if (!guaName.value || yaos.value.length !== 6) {
          common_vendor.index.showToast({
            title: "卦象数据错误",
            icon: "none"
          });
          return;
        }
        const fullYaos = yaos.value.map((value) => ({
          type: value === 1 ? "shaoyang" : "shaoyin",
          name: value === 1 ? "少阳" : "少阴",
          value,
          isChange: false
          // 64卦摇签没有动爻
        }));
        common_vendor.index.__f__("log", "at pages/gua64/analysis.vue:78", {
          gua: fullYaos,
          matter: matter.value,
          upperGua: upperGuaName,
          lowerGua: lowerGuaName,
          guaName: guaName.value
        });
        utils_aiExplain.explainLiuyao(fullYaos, {
          matter: matter.value,
          upperGua: upperGuaName,
          lowerGua: lowerGuaName,
          guaName: guaName.value
        }).then((text) => {
          explainText.value = text;
        }).catch((err) => {
          common_vendor.index.__f__("error", "at pages/gua64/analysis.vue:97", "解卦失败", err);
          let errorMsg = "解卦失败，请稍后重试";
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
          explainText.value = "解卦服务暂时不可用，请稍后重试。";
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/gua64/analysis.vue:116", "页面加载错误", error);
        common_vendor.index.showToast({
          title: "数据解析失败",
          icon: "none"
        });
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(guaName.value),
        b: !explainText.value
      }, !explainText.value ? {} : {
        c: htmlContent.value
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-25ef7b6d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/gua64/analysis.js.map
