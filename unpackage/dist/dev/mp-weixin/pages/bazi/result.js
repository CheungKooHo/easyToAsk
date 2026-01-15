"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_bazi = require("../../utils/bazi.js");
const composables_useReward = require("../../composables/useReward.js");
const _sfc_main = {
  __name: "result",
  setup(__props) {
    const { runRewardTask, checkRewardStatus, getShareConfig, rewardType } = composables_useReward.useReward();
    const baziData = common_vendor.ref({
      year: {},
      month: {},
      day: {},
      hour: {},
      gender: "",
      birthPlace: "",
      birthDate: "",
      birthTime: "",
      dayGan: "",
      dayZhi: ""
    });
    const wuxingToPinyin = {
      木: "mu",
      火: "huo",
      土: "tu",
      金: "jin",
      水: "shui"
    };
    const getWuxingPinyin = (wuxing) => {
      return wuxingToPinyin[wuxing] || "";
    };
    const formatFuXing = (cangGan, dayGan) => {
      if (!cangGan || cangGan.length === 0)
        return "-";
      return cangGan.map((g) => utils_bazi.getShiShen(dayGan, g.value));
    };
    common_vendor.onShareAppMessage((res) => {
      return getShareConfig();
    });
    const goAnalysis = () => {
      runRewardTask(toAnalysis);
    };
    const toAnalysis = () => {
      const analysisData = {
        year: `${baziData.value.year.gan}${baziData.value.year.zhi}`,
        month: `${baziData.value.month.gan}${baziData.value.month.zhi}`,
        day: `${baziData.value.day.gan}${baziData.value.day.zhi}`,
        hour: `${baziData.value.hour.gan}${baziData.value.hour.zhi}`,
        wuxing: getWuxingDistribution(),
        gender: baziData.value.gender,
        birthPlace: baziData.value.birthPlace,
        birthDate: baziData.value.birthDate,
        birthTime: baziData.value.birthTime
      };
      common_vendor.index.navigateTo({
        url: `/pages/bazi/analysis?data=${encodeURIComponent(
          JSON.stringify(analysisData)
        )}`
      });
    };
    const getWuxingDistribution = () => {
      const wuxing = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
      const ganWuxing = {
        甲: "木",
        乙: "木",
        丙: "火",
        丁: "火",
        戊: "土",
        己: "土",
        庚: "金",
        辛: "金",
        壬: "水",
        癸: "水"
      };
      const zhiWuxing = {
        子: "水",
        丑: "土",
        寅: "木",
        卯: "木",
        辰: "土",
        巳: "火",
        午: "火",
        未: "土",
        申: "金",
        酉: "金",
        戌: "土",
        亥: "水"
      };
      [
        baziData.value.year.gan,
        baziData.value.month.gan,
        baziData.value.day.gan,
        baziData.value.hour.gan
      ].forEach((gan) => {
        const wx2 = ganWuxing[gan];
        if (wx2)
          wuxing[wx2]++;
      });
      [
        baziData.value.year.zhi,
        baziData.value.month.zhi,
        baziData.value.day.zhi,
        baziData.value.hour.zhi
      ].forEach((zhi) => {
        const wx2 = zhiWuxing[zhi];
        if (wx2)
          wuxing[wx2]++;
      });
      return wuxing;
    };
    common_vendor.onLoad((query) => {
      try {
        const birthDate = decodeURIComponent(query.birthDate || "");
        const birthTime = decodeURIComponent(query.birthTime || "");
        const gender = decodeURIComponent(query.gender || "");
        const birthPlace = decodeURIComponent(query.birthPlace || "");
        if (!birthDate || !birthTime || !gender || !birthPlace) {
          common_vendor.index.showToast({
            title: "数据错误",
            icon: "none"
          });
          return;
        }
        const result = utils_bazi.paiPan(birthDate, birthTime, gender, birthPlace);
        baziData.value = result;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/bazi/result.vue:465", "排盘失败", error);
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
        a: common_vendor.t(baziData.value.birthDate),
        b: common_vendor.t(baziData.value.birthTime),
        c: common_vendor.t(baziData.value.gender === "male" ? "乾造" : "坤造"),
        d: common_vendor.t(baziData.value.birthPlace),
        e: common_vendor.t(baziData.value.year.shiShen),
        f: common_vendor.t(baziData.value.month.shiShen),
        g: common_vendor.t(baziData.value.day.shiShen),
        h: common_vendor.t(baziData.value.hour.shiShen),
        i: common_vendor.t(baziData.value.year.gan),
        j: common_vendor.n(`era-${getWuxingPinyin(baziData.value.year.wuxingGan)}`),
        k: common_vendor.t(baziData.value.month.gan),
        l: common_vendor.n(`era-${getWuxingPinyin(baziData.value.month.wuxingGan)}`),
        m: common_vendor.t(baziData.value.day.gan),
        n: common_vendor.n(`era-${getWuxingPinyin(baziData.value.day.wuxingGan)}`),
        o: common_vendor.t(baziData.value.hour.gan),
        p: common_vendor.n(`era-${getWuxingPinyin(baziData.value.hour.wuxingGan)}`),
        q: common_vendor.t(baziData.value.year.zhi),
        r: common_vendor.n(`era-${getWuxingPinyin(baziData.value.year.wuxingZhi)}`),
        s: common_vendor.t(baziData.value.month.zhi),
        t: common_vendor.n(`era-${getWuxingPinyin(baziData.value.month.wuxingZhi)}`),
        v: common_vendor.t(baziData.value.day.zhi),
        w: common_vendor.n(`era-${getWuxingPinyin(baziData.value.day.wuxingZhi)}`),
        x: common_vendor.t(baziData.value.hour.zhi),
        y: common_vendor.n(`era-${getWuxingPinyin(baziData.value.hour.wuxingZhi)}`),
        z: common_vendor.f(baziData.value.year.cangGan, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.value),
            b: item,
            c: common_vendor.n(`era-${getWuxingPinyin(item.wuxing)}`)
          };
        }),
        A: common_vendor.f(baziData.value.month.cangGan, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.value),
            b: item,
            c: common_vendor.n(`era-${getWuxingPinyin(item.wuxing)}`)
          };
        }),
        B: common_vendor.f(baziData.value.day.cangGan, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.value),
            b: item,
            c: common_vendor.n(`era-${getWuxingPinyin(item.wuxing)}`)
          };
        }),
        C: common_vendor.f(baziData.value.hour.cangGan, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.value),
            b: item,
            c: common_vendor.n(`era-${getWuxingPinyin(item.wuxing)}`)
          };
        }),
        D: common_vendor.f(formatFuXing(baziData.value.year.cangGan, baziData.value.dayGan), (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        E: common_vendor.f(formatFuXing(baziData.value.month.cangGan, baziData.value.dayGan), (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        F: common_vendor.f(formatFuXing(baziData.value.day.cangGan, baziData.value.dayGan), (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        G: common_vendor.f(formatFuXing(baziData.value.hour.cangGan, baziData.value.dayGan), (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        H: common_vendor.t(baziData.value.year.xingYun),
        I: common_vendor.t(baziData.value.month.xingYun),
        J: common_vendor.t(baziData.value.day.xingYun),
        K: common_vendor.t(baziData.value.hour.xingYun),
        L: common_vendor.t(baziData.value.year.ziZuo),
        M: common_vendor.t(baziData.value.month.ziZuo),
        N: common_vendor.t(baziData.value.day.ziZuo),
        O: common_vendor.t(baziData.value.hour.ziZuo),
        P: common_vendor.t(baziData.value.year.kongWang || "-"),
        Q: common_vendor.t(baziData.value.month.kongWang || "-"),
        R: common_vendor.t(baziData.value.day.kongWang || "-"),
        S: common_vendor.t(baziData.value.hour.kongWang || "-"),
        T: common_vendor.t(baziData.value.year.naYin),
        U: common_vendor.t(baziData.value.month.naYin),
        V: common_vendor.t(baziData.value.day.naYin),
        W: common_vendor.t(baziData.value.hour.naYin),
        X: common_vendor.f(baziData.value.year.shenSha, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        Y: common_vendor.f(baziData.value.month.shenSha, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        Z: common_vendor.f(baziData.value.day.shenSha, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        aa: common_vendor.f(baziData.value.hour.shenSha, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        ab: common_vendor.unref(rewardType) === "ad"
      }, common_vendor.unref(rewardType) === "ad" ? {} : {}, {
        ac: common_vendor.unref(rewardType) === "ad"
      }, common_vendor.unref(rewardType) === "ad" ? {
        ad: common_vendor.o(goAnalysis)
      } : {
        ae: common_vendor.o(goAnalysis)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5fb44560"]]);
_sfc_main.__runtimeHooks = 2;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/bazi/result.js.map
