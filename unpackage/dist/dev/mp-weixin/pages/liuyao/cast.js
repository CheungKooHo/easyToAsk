"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "cast",
  setup(__props) {
    const matter = common_vendor.ref("");
    const canSubmit = common_vendor.computed(() => {
      return matter.value && matter.value.trim().length > 0;
    });
    const yaos = common_vendor.ref([]);
    const coins = common_vendor.ref([null, null, null]);
    const isCasting = common_vendor.ref(false);
    const reversedYaos = common_vendor.computed(() => {
      return yaos.value.map((yao, index) => ({ ...yao, originalIndex: index })).reverse();
    });
    const getYaoType = (coinResults) => {
      const headCount = coinResults.filter((c) => c === "head").length;
      coinResults.filter((c) => c === "tail").length;
      if (headCount === 3) {
        return { type: "laoyang", name: "老阳", value: 1, isChange: true };
      } else if (headCount === 2) {
        return { type: "shaoyang", name: "少阳", value: 1, isChange: false };
      } else if (headCount === 1) {
        return { type: "shaoyin", name: "少阴", value: 0, isChange: false };
      } else {
        return { type: "laoyin", name: "老阴", value: 0, isChange: true };
      }
    };
    const cast = () => {
      if (!canSubmit.value) {
        common_vendor.index.showToast({
          title: "请输入学习主题",
          icon: "none"
        });
        return;
      }
      if (isCasting.value || yaos.value.length >= 6)
        return;
      isCasting.value = true;
      coins.value = [null, null, null];
      const rotateDuration = 1500;
      const steps = 20;
      const stepDuration = rotateDuration / steps;
      let step = 0;
      const rotateInterval = setInterval(() => {
        step++;
        coins.value = coins.value.map(() => {
          return Math.random() > 0.5 ? "head" : "tail";
        });
        if (step >= steps) {
          clearInterval(rotateInterval);
          const finalResults = [
            Math.random() > 0.5 ? "head" : "tail",
            Math.random() > 0.5 ? "head" : "tail",
            Math.random() > 0.5 ? "head" : "tail"
          ];
          coins.value = finalResults;
          const yaoResult = getYaoType(finalResults);
          yaoResult.coins = [...finalResults];
          yaos.value.push(yaoResult);
          setTimeout(() => {
            isCasting.value = false;
            coins.value = [null, null, null];
          }, 500);
        }
      }, stepDuration);
    };
    const finish = () => {
      if (yaos.value.length !== 6)
        return;
      common_vendor.index.navigateTo({
        url: `/pages/liuyao/result?matter=${encodeURIComponent(
          matter.value.trim()
        )}&yao=${JSON.stringify(yaos.value)}`
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: matter.value,
        b: common_vendor.o(($event) => matter.value = $event.detail.value),
        c: yaos.value.length > 0
      }, yaos.value.length > 0 ? {
        d: common_vendor.f(reversedYaos.value, (yao, index, i0) => {
          return common_vendor.e({
            a: yao.originalIndex === 0
          }, yao.originalIndex === 0 ? {} : yao.originalIndex === 1 ? {} : yao.originalIndex === 2 ? {} : yao.originalIndex === 3 ? {} : yao.originalIndex === 4 ? {} : yao.originalIndex === 5 ? {} : {}, {
            b: yao.originalIndex === 1,
            c: yao.originalIndex === 2,
            d: yao.originalIndex === 3,
            e: yao.originalIndex === 4,
            f: yao.originalIndex === 5,
            g: common_vendor.f(yao.coins, (coin, coinIndex, i1) => {
              return common_vendor.e({
                a: coin === "head"
              }, coin === "head" ? {} : coin === "tail" ? {} : {}, {
                b: coin === "tail",
                c: coinIndex,
                d: coin === "head" ? 1 : "",
                e: coin === "tail" ? 1 : ""
              });
            }),
            h: yao.type === "laoyang"
          }, yao.type === "laoyang" ? {} : {}, {
            i: yao.type === "laoyin"
          }, yao.type === "laoyin" ? {} : {}, {
            j: common_vendor.t(yao.name),
            k: index,
            l: index === 0 ? 1 : ""
          });
        })
      } : {}, {
        e: yaos.value.length < 6
      }, yaos.value.length < 6 ? common_vendor.e({
        f: common_vendor.t(yaos.value.length + 1),
        g: common_vendor.f(coins.value, (coin, index, i0) => {
          return common_vendor.e({
            a: coin === "head"
          }, coin === "head" ? {} : coin === "tail" ? {} : {}, {
            b: coin === "tail",
            c: index,
            d: coin === "head" ? 1 : "",
            e: coin === "tail" ? 1 : ""
          });
        }),
        h: isCasting.value ? 1 : "",
        i: !isCasting.value
      }, !isCasting.value ? {} : {}, {
        j: isCasting.value || !canSubmit.value,
        k: common_vendor.o(cast)
      }) : {
        l: common_vendor.o(finish)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f2b40c86"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/liuyao/cast.js.map
