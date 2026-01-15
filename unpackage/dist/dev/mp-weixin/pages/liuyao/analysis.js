"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_gua64 = require("../../utils/gua64.js");
const utils_aiExplain = require("../../utils/aiExplain.js");
const utils_markdown = require("../../utils/markdown.js");
const _sfc_main = {
  __name: "analysis",
  setup(__props) {
    const yaos = common_vendor.ref([]);
    const fullYaosData = common_vendor.ref([]);
    const guaName = common_vendor.ref("");
    const explainText = common_vendor.ref("");
    const upperGua = common_vendor.ref({});
    const lowerGua = common_vendor.ref({});
    const htmlContent = common_vendor.computed(() => {
      if (!explainText.value)
        return "";
      return utils_markdown.markdownToHtml(explainText.value);
    });
    const baguaMap = {
      111: { key: "qian", name: "乾" },
      "000": { key: "kun", name: "坤" },
      "001": { key: "zhen", name: "震" },
      "010": { key: "kan", name: "坎" },
      "011": { key: "gen", name: "艮" },
      100: { key: "xun", name: "巽" },
      101: { key: "li", name: "离" },
      110: { key: "dui", name: "兑" }
    };
    const getGuaByThree = (arr) => {
      const key = arr.join("");
      return baguaMap[key];
    };
    const getGua = (arr) => {
      const lower = arr.slice(0, 3);
      const upper = arr.slice(3, 6);
      lowerGua.value = getGuaByThree(lower);
      upperGua.value = getGuaByThree(upper);
      const mapKey = `${upperGua.value.key}_${lowerGua.value.key}`;
      return utils_gua64.gua64Map[mapKey] || "未知卦";
    };
    common_vendor.onLoad((query) => {
      try {
        const matter = decodeURIComponent(query.matter || "");
        const yaoData = JSON.parse(query.yao);
        fullYaosData.value = yaoData;
        yaos.value = yaoData.map(
          (yao) => typeof yao === "object" ? yao.value : yao
        );
        guaName.value = getGua(yaos.value);
        if (!upperGua.value.name || !lowerGua.value.name) {
          common_vendor.index.showToast({
            title: "卦象数据错误",
            icon: "none"
          });
          return;
        }
        common_vendor.index.__f__("log", "at pages/liuyao/analysis.vue:108", {
          gua: fullYaosData.value,
          matter,
          upperGua: upperGua.value.name || "",
          lowerGua: lowerGua.value.name || "",
          guaName: guaName.value || ""
        });
        utils_aiExplain.explainLiuyao(fullYaosData.value, {
          matter,
          upperGua: upperGua.value.name || "",
          lowerGua: lowerGua.value.name || "",
          guaName: guaName.value || ""
        }).then((text) => {
          explainText.value = text;
        }).catch((err) => {
          common_vendor.index.__f__("error", "at pages/liuyao/analysis.vue:127", "解卦失败", err);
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
        }).finally(() => {
          common_vendor.index.hideLoading();
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/liuyao/analysis.vue:149", "页面加载错误", error);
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
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-41493e7a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/liuyao/analysis.js.map
