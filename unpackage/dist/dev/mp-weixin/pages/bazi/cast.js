"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "cast",
  setup(__props) {
    const birthDate = common_vendor.ref("");
    const birthTime = common_vendor.ref("");
    const gender = common_vendor.ref("");
    const birthPlace = common_vendor.ref("");
    const placeIndex = common_vendor.ref([0, 0, 0]);
    const placeDataRaw = common_vendor.ref([]);
    const placeData = common_vendor.ref([
      [],
      // 第一列：省份
      [],
      // 第二列：城市
      []
      // 第三列：区县
    ]);
    const convertToPickerFormat = (data) => {
      return data.map((province) => {
        const provinceItem = {
          name: province.label,
          value: province.value,
          cities: []
        };
        if (province.children && province.children.length > 0) {
          provinceItem.cities = province.children.map((city) => {
            const cityItem = {
              name: city.label,
              value: city.value,
              districts: []
            };
            if (city.children && city.children.length > 0) {
              cityItem.districts = city.children.map((district) => ({
                name: district.label,
                value: district.value
              }));
            }
            return cityItem;
          });
        }
        return provinceItem;
      });
    };
    common_vendor.onMounted(() => {
      var _a, _b, _c, _d;
      try {
        const convertedData = convertToPickerFormat(common_vendor.s);
        placeDataRaw.value = convertedData;
        placeData.value[0] = convertedData.map((p) => ({ name: p.name }));
        if (((_b = (_a = convertedData[0]) == null ? void 0 : _a.cities) == null ? void 0 : _b.length) > 0) {
          placeData.value[1] = convertedData[0].cities.map((c) => ({
            name: c.name
          }));
          if (((_d = (_c = convertedData[0].cities[0]) == null ? void 0 : _c.districts) == null ? void 0 : _d.length) > 0) {
            placeData.value[2] = convertedData[0].cities[0].districts.map((d) => ({
              name: d.name
            }));
          }
        }
        common_vendor.index.__f__("log", "at pages/bazi/cast.vue:188", "省市区数据加载完成，共", convertedData.length, "个省份");
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/bazi/cast.vue:190", "加载省市区数据失败:", error);
        common_vendor.index.showToast({
          title: "数据加载失败",
          icon: "none"
        });
      }
    });
    const onPlaceChange = (e) => {
      var _a, _b;
      placeIndex.value = e.detail.value;
      const [provinceIdx, cityIdx, districtIdx] = e.detail.value;
      const province = placeDataRaw.value[provinceIdx];
      const city = (_a = province == null ? void 0 : province.cities) == null ? void 0 : _a[cityIdx];
      const district = (_b = city == null ? void 0 : city.districts) == null ? void 0 : _b[districtIdx];
      if (province && city && district) {
        birthPlace.value = `${province.name}${city.name}${district.name}`;
      } else if (province && city) {
        birthPlace.value = `${province.name}${city.name}`;
      } else if (province) {
        birthPlace.value = province.name;
      }
    };
    const onPlaceColumnChange = (e) => {
      var _a, _b;
      const { column, value } = e.detail;
      const [provinceIdx, cityIdx] = placeIndex.value;
      if (column === 0) {
        const province = placeDataRaw.value[value];
        const cities = (province == null ? void 0 : province.cities) || [];
        const districts = ((_a = cities[0]) == null ? void 0 : _a.districts) || [];
        placeData.value[1] = cities.map((c) => ({ name: c.name }));
        placeData.value[2] = districts.map((d) => ({ name: d.name }));
        placeIndex.value = [value, 0, 0];
      } else if (column === 1) {
        const province = placeDataRaw.value[provinceIdx];
        const city = (_b = province == null ? void 0 : province.cities) == null ? void 0 : _b[value];
        const districts = (city == null ? void 0 : city.districts) || [];
        placeData.value[2] = districts.map((d) => ({ name: d.name }));
        placeIndex.value = [provinceIdx, value, 0];
      } else {
        placeIndex.value = [provinceIdx, cityIdx, value];
      }
    };
    const canSubmit = common_vendor.computed(() => {
      return birthDate.value && birthTime.value && gender.value && birthPlace.value;
    });
    const onDateChange = (e) => {
      birthDate.value = e.detail.value;
    };
    const onTimeChange = (e) => {
      birthTime.value = e.detail.value;
    };
    const startPaiPan = () => {
      if (!canSubmit.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      common_vendor.index.navigateTo({
        url: `/pages/bazi/result?birthDate=${encodeURIComponent(
          birthDate.value
        )}&birthTime=${encodeURIComponent(
          birthTime.value
        )}&gender=${encodeURIComponent(
          gender.value
        )}&birthPlace=${encodeURIComponent(birthPlace.value)}`
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(birthDate.value || "请选择日期"),
        b: birthDate.value,
        c: common_vendor.o(onDateChange),
        d: common_vendor.t(birthTime.value || "请选择时间"),
        e: birthTime.value,
        f: common_vendor.o(onTimeChange),
        g: gender.value === "male" ? 1 : "",
        h: common_vendor.o(($event) => gender.value = "male"),
        i: gender.value === "female" ? 1 : "",
        j: common_vendor.o(($event) => gender.value = "female"),
        k: common_vendor.t(birthPlace.value || "请选择省市区"),
        l: placeIndex.value,
        m: placeData.value,
        n: common_vendor.o(onPlaceChange),
        o: common_vendor.o(onPlaceColumnChange),
        p: !canSubmit.value,
        q: common_vendor.o(startPaiPan)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-130d33c9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/bazi/cast.js.map
