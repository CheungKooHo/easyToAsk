"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_qimen = require("../../utils/qimen.js");
const composables_useReward = require("../../composables/useReward.js");
const _sfc_main = {
  __name: "result",
  setup(__props) {
    const { runRewardTask, checkRewardStatus, getShareConfig, rewardType } = composables_useReward.useReward();
    const qimenData = common_vendor.ref({
      matter: "",
      date: "",
      juText: "",
      jieqi: "",
      xunshou: "",
      zhifu: "",
      zhishi: "",
      maxing: "",
      kongwang: "",
      nianzhu: "",
      yuezhu: "",
      rizhu: "",
      shizhu: ""
    });
    const jiugong = common_vendor.ref([]);
    const getMaxingPosition = () => {
      if (!jiugong.value.length)
        return;
      let maGong = jiugong.value.find((item) => item.isMa);
      let maPosition = {};
      switch (maGong.num) {
        case 2:
          maPosition = { top: 0, right: 0 };
          break;
        case 6:
          maPosition = { bottom: 0, right: 0 };
          break;
        case 8:
          maPosition = { bottom: 0, left: 0 };
          break;
        case 4:
          maPosition = { top: 0, left: 0 };
          break;
      }
      return {
        zIndex: 10,
        position: "absolute",
        ...maPosition
      };
    };
    const getAnGanClass = (num) => {
      if ([9].includes(num))
        return "pos-top";
      if ([1].includes(num))
        return "pos-bottom";
      if ([4, 3, 8].includes(num))
        return "pos-left";
      if ([2, 7, 6].includes(num))
        return "pos-right";
      return "";
    };
    const getGongWuXingClass = (num) => {
      if ([3, 4].includes(num))
        return "jiugong-cell-wood";
      if ([9].includes(num))
        return "jiugong-cell-fire";
      if ([2, 5, 8].includes(num))
        return "jiugong-cell-earth";
      if ([6, 7].includes(num))
        return "jiugong-cell-metal";
      if ([1].includes(num))
        return "jiugong-cell-water";
      return "";
    };
    common_vendor.onShareAppMessage((res) => {
      return getShareConfig();
    });
    const goAnalysis = () => {
      runRewardTask(toAnalysis);
    };
    const toAnalysis = () => {
      const analysisData = {
        matter: qimenData.value.matter,
        date: qimenData.value.date,
        juText: qimenData.value.juText,
        jiugong: jiugong.value
      };
      common_vendor.index.navigateTo({
        url: `/pages/qimen/analysis?data=${encodeURIComponent(
          JSON.stringify(analysisData)
        )}`
      });
    };
    common_vendor.onLoad((query) => {
      try {
        const matter = decodeURIComponent(query.matter || "");
        const typeMap = { dao: "阴盘", chai: "拆补", zhi: "置闰" };
        const type = decodeURIComponent(query.type || "");
        const date = decodeURIComponent(query.date || "");
        const time = decodeURIComponent(query.time || "");
        if (!date || !time) {
          common_vendor.index.showToast({
            title: "数据错误",
            icon: "none"
          });
          return;
        }
        const result = utils_qimen.paiPanQimen(date, time, type);
        qimenData.value = {
          matter,
          date: date + " " + time + "【" + result.gzDay + "日" + result.gzHour + "时】",
          juText: "【" + typeMap[type] + "】" + result.juText,
          jieqi: result.baseInfo.jieqi,
          xunshou: result.baseInfo.xunshou,
          zhifu: result.baseInfo.zhifu,
          zhishi: result.baseInfo.zhishi,
          maxing: result.baseInfo.maxing,
          kongwang: result.baseInfo.kongwang,
          nianzhu: result.baseInfo.nianzhu,
          yuezhu: result.baseInfo.yuezhu,
          rizhu: result.baseInfo.rizhu,
          shizhu: result.baseInfo.shizhu
        };
        if (result.jiugong && result.jiugong.length > 0) {
          jiugong.value = result.jiugong;
          getMaxingPosition();
        } else {
          common_vendor.index.showToast({
            title: "排盘失败，请重试",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/qimen/result.vue:344", "排盘失败", error);
        common_vendor.index.showToast({
          title: "排盘失败，请重试",
          icon: "none"
        });
      }
    });
    common_vendor.onShow(() => {
      checkRewardStatus();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(qimenData.value.matter),
        b: common_vendor.t(qimenData.value.date),
        c: common_vendor.t(qimenData.value.jieqi),
        d: common_vendor.t(qimenData.value.juText),
        e: common_vendor.t(qimenData.value.nianzhu),
        f: common_vendor.t(qimenData.value.yuezhu),
        g: common_vendor.t(qimenData.value.rizhu),
        h: common_vendor.t(qimenData.value.shizhu),
        i: common_vendor.t(qimenData.value.xunshou),
        j: common_vendor.t(qimenData.value.zhifu),
        k: common_vendor.t(qimenData.value.zhishi),
        l: common_vendor.t(qimenData.value.maxing),
        m: common_vendor.t(qimenData.value.kongwang),
        n: common_vendor.f(jiugong.value, (cell, index, i0) => {
          return common_vendor.e({
            a: index != 4
          }, index != 4 ? common_vendor.e({
            b: common_vendor.t(cell.shen || ""),
            c: common_vendor.t(cell.tianPan || ""),
            d: common_vendor.t(cell.diPan || ""),
            e: common_vendor.t(cell.xing || ""),
            f: common_vendor.t(cell.men || ""),
            g: cell.isKong
          }, cell.isKong ? {} : {}, {
            h: cell.anGan
          }, cell.anGan ? {
            i: common_vendor.t(cell.anGan),
            j: common_vendor.n(getAnGanClass(cell.num))
          } : {}) : {}, {
            k: index,
            l: common_vendor.n(getGongWuXingClass(cell.num)),
            m: cell.bgText
          });
        }),
        o: common_vendor.s$1(getMaxingPosition()),
        p: common_vendor.unref(rewardType) === "ad"
      }, common_vendor.unref(rewardType) === "ad" ? {} : {}, {
        q: common_vendor.unref(rewardType) === "ad"
      }, common_vendor.unref(rewardType) === "ad" ? {
        r: common_vendor.o(goAnalysis)
      } : {
        s: common_vendor.o(goAnalysis)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e1500ade"]]);
_sfc_main.__runtimeHooks = 2;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/qimen/result.js.map
