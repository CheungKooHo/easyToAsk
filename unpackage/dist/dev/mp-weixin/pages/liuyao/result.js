"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_gua64 = require("../../utils/gua64.js");
const utils_yijing = require("../../utils/yijing.js");
const composables_useReward = require("../../composables/useReward.js");
const _sfc_main = {
  __name: "result",
  setup(__props) {
    const { runRewardTask, checkRewardStatus, getShareConfig, rewardType } = composables_useReward.useReward();
    const matter = common_vendor.ref("");
    const yaos = common_vendor.ref([]);
    const fullYaosData = common_vendor.ref([]);
    const lowerGua = common_vendor.ref({});
    const upperGua = common_vendor.ref({});
    const guaName = common_vendor.ref("");
    const reversedYaos = common_vendor.computed(() => {
      return yaos.value.map((value, index) => ({ value, originalIndex: index })).reverse();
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
    const getYaoClass = (index) => {
      if (index === 0)
        return "yao-chu";
      if (index === 5)
        return "yao-shang";
      return "";
    };
    const guaCi = common_vendor.computed(() => {
      if (!guaName.value)
        return { guaCi: "", tuan: "" };
      return utils_yijing.getGuaCi(guaName.value);
    });
    common_vendor.onShareAppMessage((res) => {
      return getShareConfig();
    });
    const goAnalysis = () => {
      runRewardTask(toAnalysis);
    };
    const toAnalysis = () => {
      common_vendor.index.navigateTo({
        url: `/pages/liuyao/analysis?matter=${matter.value}&yao=${JSON.stringify(
          fullYaosData.value
        )}`
      });
    };
    common_vendor.onLoad((query) => {
      const yaoData = JSON.parse(query.yao);
      matter.value = query.matter;
      const isFullYaoData = Array.isArray(yaoData) && yaoData.length > 0 && typeof yaoData[0] === "object" && yaoData[0].hasOwnProperty("type");
      if (isFullYaoData) {
        yaos.value = yaoData.map((yao) => yao.value);
        fullYaosData.value = yaoData;
      } else {
        yaos.value = yaoData;
        fullYaosData.value = yaos.value.map((value, index) => ({
          type: value === 1 ? "shaoyang" : "shaoyin",
          name: value === 1 ? "少阳" : "少阴",
          value,
          isChange: false
        }));
      }
      const lower = yaos.value.slice(0, 3);
      const upper = yaos.value.slice(3, 6);
      lowerGua.value = getGuaByThree(lower);
      upperGua.value = getGuaByThree(upper);
      const mapKey = `${upperGua.value.key}_${lowerGua.value.key}`;
      guaName.value = utils_gua64.gua64Map[mapKey] || "未知卦";
    });
    common_vendor.onShow(() => {
      checkRewardStatus();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(reversedYaos.value, (item, i, i0) => {
          return common_vendor.e({
            a: item.originalIndex === 0
          }, item.originalIndex === 0 ? {} : item.originalIndex === 1 ? {} : item.originalIndex === 2 ? {} : item.originalIndex === 3 ? {} : item.originalIndex === 4 ? {} : item.originalIndex === 5 ? {} : {}, {
            b: item.originalIndex === 1,
            c: item.originalIndex === 2,
            d: item.originalIndex === 3,
            e: item.originalIndex === 4,
            f: item.originalIndex === 5,
            g: item.value === 1
          }, item.value === 1 ? {} : {}, {
            h: i,
            i: common_vendor.n(getYaoClass(item.originalIndex))
          });
        }),
        b: common_vendor.t(upperGua.value.name),
        c: common_vendor.t(lowerGua.value.name),
        d: common_vendor.t(guaName.value),
        e: guaCi.value.guaCi
      }, guaCi.value.guaCi ? common_vendor.e({
        f: common_vendor.t(guaCi.value.guaCi),
        g: guaCi.value.tuan
      }, guaCi.value.tuan ? {
        h: common_vendor.t(guaCi.value.tuan)
      } : {}) : {}, {
        i: common_vendor.unref(rewardType) === "ad"
      }, common_vendor.unref(rewardType) === "ad" ? {} : {}, {
        j: common_vendor.unref(rewardType) === "ad"
      }, common_vendor.unref(rewardType) === "ad" ? {
        k: common_vendor.o(goAnalysis)
      } : {
        l: common_vendor.o(goAnalysis)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7539626c"]]);
_sfc_main.__runtimeHooks = 2;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/liuyao/result.js.map
