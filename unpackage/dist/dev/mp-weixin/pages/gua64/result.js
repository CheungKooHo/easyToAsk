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
    const lowerGua = common_vendor.ref({});
    const upperGua = common_vendor.ref({});
    const guaName = common_vendor.ref("");
    const reversedYaos = common_vendor.computed(() => {
      return yaos.value.map((value, index) => ({ value, originalIndex: index })).reverse();
    });
    const baguaYaoMap = {
      qian: [1, 1, 1],
      // 乾
      kun: [0, 0, 0],
      // 坤
      zhen: [0, 0, 1],
      // 震
      kan: [0, 1, 0],
      // 坎
      gen: [0, 1, 1],
      // 艮
      xun: [1, 0, 0],
      // 巽
      li: [1, 0, 1],
      // 离
      dui: [1, 1, 0]
      // 兑
    };
    const baguaNameMap = {
      qian: "乾",
      kun: "坤",
      zhen: "震",
      kan: "坎",
      gen: "艮",
      xun: "巽",
      li: "离",
      dui: "兑"
    };
    const getYaosFromGuaName = (guaName2) => {
      let guaKey = null;
      for (const [key, value] of Object.entries(utils_gua64.gua64Map)) {
        if (value === guaName2) {
          guaKey = key;
          break;
        }
      }
      if (!guaKey) {
        return null;
      }
      const [upperKey, lowerKey] = guaKey.split("_");
      const upperYao = baguaYaoMap[upperKey] || [];
      const lowerYao = baguaYaoMap[lowerKey] || [];
      return {
        yaos: [...lowerYao, ...upperYao],
        // 下卦在前，上卦在后
        upperGua: { key: upperKey, name: baguaNameMap[upperKey] },
        lowerGua: { key: lowerKey, name: baguaNameMap[lowerKey] }
      };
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
        url: `/pages/gua64/analysis?matter=${matter.value}&guaName=${encodeURIComponent(guaName.value)}&yao=${JSON.stringify(
          yaos.value
        )}&upperGua=${encodeURIComponent(
          upperGua.value.name || ""
        )}&lowerGua=${encodeURIComponent(lowerGua.value.name || "")}`
      });
    };
    common_vendor.onLoad((query) => {
      guaName.value = decodeURIComponent(query.guaName || "");
      matter.value = query.matter;
      const guaData = getYaosFromGuaName(guaName.value);
      if (guaData) {
        yaos.value = guaData.yaos;
        upperGua.value = guaData.upperGua;
        lowerGua.value = guaData.lowerGua;
      } else {
        common_vendor.index.showToast({
          title: "卦象数据错误",
          icon: "none"
        });
      }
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
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9dda2125"]]);
_sfc_main.__runtimeHooks = 2;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/gua64/result.js.map
