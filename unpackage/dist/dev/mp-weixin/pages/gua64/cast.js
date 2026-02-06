"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_gua64 = require("../../utils/gua64.js");
const _sfc_main = {
  __name: "cast",
  setup(__props) {
    const matter = common_vendor.ref("");
    const canSubmit = common_vendor.computed(() => {
      return matter.value && matter.value.trim().length > 0;
    });
    const isShaking = common_vendor.ref(false);
    const resultGua = common_vendor.ref("");
    const shakingQians = common_vendor.ref([]);
    const getAllGuas = () => {
      return Object.values(utils_gua64.gua64Map);
    };
    const cast = () => {
      if (!canSubmit.value) {
        common_vendor.index.showToast({
          title: "请输入学习主题",
          icon: "none"
        });
        return;
      }
      if (isShaking.value)
        return;
      isShaking.value = true;
      resultGua.value = "";
      const allGuas = getAllGuas();
      shakingQians.value = [];
      const animationSteps = 15;
      let step = 0;
      const shakeInterval = setInterval(() => {
        step++;
        const randomCount = Math.floor(Math.random() * 3) + 2;
        shakingQians.value = [];
        for (let i = 0; i < randomCount; i++) {
          const randomIndex = Math.floor(Math.random() * allGuas.length);
          shakingQians.value.push(allGuas[randomIndex]);
        }
        if (step >= animationSteps) {
          clearInterval(shakeInterval);
          const finalIndex = Math.floor(Math.random() * allGuas.length);
          resultGua.value = allGuas[finalIndex];
          setTimeout(() => {
            isShaking.value = false;
            shakingQians.value = [];
          }, 500);
        }
      }, 100);
    };
    const viewResult = () => {
      common_vendor.index.__f__("log", "at pages/gua64/cast.vue:164", "viewResult 被调用", resultGua.value);
      if (!resultGua.value) {
        common_vendor.index.__f__("warn", "at pages/gua64/cast.vue:166", "resultGua 为空");
        common_vendor.index.showToast({
          title: "请先随机抽取",
          icon: "none"
        });
        return;
      }
      const url = `/pages/gua64/result?matter=${encodeURIComponent(
        matter.value.trim()
      )}&guaName=${encodeURIComponent(resultGua.value)}`;
      common_vendor.index.__f__("log", "at pages/gua64/cast.vue:177", "跳转URL:", url);
      common_vendor.index.navigateTo({
        url,
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/gua64/cast.vue:182", "跳转失败", err);
          common_vendor.index.showToast({
            title: "跳转失败，请检查页面路径",
            icon: "none"
          });
        }
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isShaking.value
      }, isShaking.value ? {
        b: common_vendor.f(shakingQians.value, (qian, index, i0) => {
          return {
            a: common_vendor.t(qian),
            b: index,
            c: `${index * 0.1}s`
          };
        })
      } : {}, {
        c: resultGua.value && !isShaking.value
      }, resultGua.value && !isShaking.value ? {
        d: common_vendor.t(resultGua.value)
      } : {}, {
        e: isShaking.value ? 1 : "",
        f: matter.value,
        g: common_vendor.o(($event) => matter.value = $event.detail.value),
        h: !resultGua.value
      }, !resultGua.value ? common_vendor.e({
        i: !isShaking.value
      }, !isShaking.value ? {} : {}, {
        j: isShaking.value || !canSubmit.value,
        k: common_vendor.o(cast)
      }) : {
        l: common_vendor.o(viewResult),
        m: common_vendor.o(viewResult)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-20f0d523"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/gua64/cast.js.map
