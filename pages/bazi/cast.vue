<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header">
      <view class="title">天干地支学习</view>
      <view class="subtitle">学习历法知识 · 了解五行</view>
      <view class="divider"></view>
    </view>

    <!-- 输入表单 -->
    <view class="form-card">
      <!-- 出生日期时间 -->
      <view class="form-section">
        <view class="form-label">
          <text class="label-icon">📅</text>
          <text>出生日期时间</text>
        </view>
        <view class="form-row">
          <picker
            mode="date"
            :value="birthDate"
            @change="onDateChange"
            class="picker-input"
          >
            <view class="picker-display">
              {{ birthDate || "请选择日期" }}
            </view>
          </picker>
        </view>
        <view class="form-row">
          <picker
            mode="time"
            :value="birthTime"
            @change="onTimeChange"
            class="picker-input"
          >
            <view class="picker-display">
              {{ birthTime || "请选择时间" }}
            </view>
          </picker>
        </view>
        <view class="form-tip">
          <text class="tip-icon">💡</text>
          <text>可选择真太阳时或标准时间</text>
        </view>
      </view>

      <!-- 性别 -->
      <view class="form-section">
        <view class="form-label">
          <text class="label-icon">👤</text>
          <text>性别</text>
        </view>
        <view class="gender-group">
          <view
            class="gender-item"
            :class="{ active: gender === 'male' }"
            @click="gender = 'male'"
          >
            <text class="gender-icon">♂</text>
            <text class="gender-text">男</text>
          </view>
          <view
            class="gender-item"
            :class="{ active: gender === 'female' }"
            @click="gender = 'female'"
          >
            <text class="gender-icon">♀</text>
            <text class="gender-text">女</text>
          </view>
        </view>
      </view>

      <!-- 出生地 -->
      <view class="form-section">
        <view class="form-label">
          <text class="label-icon">📍</text>
          <text>出生地</text>
        </view>
        <view class="form-row">
          <picker
            mode="multiSelector"
            :value="placeIndex"
            :range="placeData"
            range-key="name"
            @change="onPlaceChange"
            @columnchange="onPlaceColumnChange"
            class="picker-input"
          >
            <view class="picker-display">
              {{ birthPlace || "请选择省市区" }}
            </view>
          </picker>
        </view>
        <view class="form-tip">
          <text class="tip-icon">💡</text>
          <text>用于计算真太阳时</text>
        </view>
      </view>
    </view>

    <!-- 生成历法信息按钮 -->
    <view class="btn-area">
      <button class="cast-btn" :disabled="!canSubmit" @click="startPaiPan">
        <text>生成历法信息</text>
      </button>
    </view>

    <!-- 底部说明 -->
    <view class="footer">
      <view class="footer-line"></view>
      <view class="footer-text">传统文化知识学习，仅供学术研究参考</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { regionData } from "element-china-area-data";

const birthDate = ref("");
const birthTime = ref("");
const gender = ref("");
const birthPlace = ref("");
const placeIndex = ref([0, 0, 0]);

// 原始省市区数据（嵌套结构）
const placeDataRaw = ref([]);

// 用于 picker 的二维数组数据
const placeData = ref([
  [], // 第一列：省份
  [], // 第二列：城市
  [], // 第三列：区县
]);

// 转换数据格式为 picker 需要的格式
const convertToPickerFormat = (data) => {
  return data.map((province) => {
    const provinceItem = {
      name: province.label,
      value: province.value,
      cities: [],
    };

    if (province.children && province.children.length > 0) {
      provinceItem.cities = province.children.map((city) => {
        const cityItem = {
          name: city.label,
          value: city.value,
          districts: [],
        };

        if (city.children && city.children.length > 0) {
          cityItem.districts = city.children.map((district) => ({
            name: district.label,
            value: district.value,
          }));
        }

        return cityItem;
      });
    }

    return provinceItem;
  });
};

// 初始化数据
onMounted(() => {
  try {
    const convertedData = convertToPickerFormat(regionData);
    placeDataRaw.value = convertedData;

    // 初始化 picker 数据
    placeData.value[0] = convertedData.map((p) => ({ name: p.name }));
    if (convertedData[0]?.cities?.length > 0) {
      placeData.value[1] = convertedData[0].cities.map((c) => ({
        name: c.name,
      }));
      if (convertedData[0].cities[0]?.districts?.length > 0) {
        placeData.value[2] = convertedData[0].cities[0].districts.map((d) => ({
          name: d.name,
        }));
      }
    }

    console.log("省市区数据加载完成，共", convertedData.length, "个省份");
  } catch (error) {
    console.error("加载省市区数据失败:", error);
    uni.showToast({
      title: "数据加载失败",
      icon: "none",
    });
  }
});

// 出生地选择变化
const onPlaceChange = (e) => {
  placeIndex.value = e.detail.value;
  const [provinceIdx, cityIdx, districtIdx] = e.detail.value;

  const province = placeDataRaw.value[provinceIdx];
  const city = province?.cities?.[cityIdx];
  const district = city?.districts?.[districtIdx];

  if (province && city && district) {
    birthPlace.value = `${province.name}${city.name}${district.name}`;
  } else if (province && city) {
    birthPlace.value = `${province.name}${city.name}`;
  } else if (province) {
    birthPlace.value = province.name;
  }
};

// 列变化时更新数据
const onPlaceColumnChange = (e) => {
  const { column, value } = e.detail;
  const [provinceIdx, cityIdx] = placeIndex.value;

  if (column === 0) {
    // 省份变化，更新城市和区县
    const province = placeDataRaw.value[value];
    const cities = province?.cities || [];
    const districts = cities[0]?.districts || [];

    placeData.value[1] = cities.map((c) => ({ name: c.name }));
    placeData.value[2] = districts.map((d) => ({ name: d.name }));

    // 更新索引
    placeIndex.value = [value, 0, 0];
  } else if (column === 1) {
    // 城市变化，更新区县
    const province = placeDataRaw.value[provinceIdx];
    const city = province?.cities?.[value];
    const districts = city?.districts || [];

    placeData.value[2] = districts.map((d) => ({ name: d.name }));

    // 更新索引
    placeIndex.value = [provinceIdx, value, 0];
  } else {
    // 区县变化，只更新索引
    placeIndex.value = [provinceIdx, cityIdx, value];
  }
};

// 检查是否可以提交
const canSubmit = computed(() => {
  return birthDate.value && birthTime.value && gender.value && birthPlace.value;
});

// 日期选择
const onDateChange = (e) => {
  birthDate.value = e.detail.value;
};

// 时间选择
const onTimeChange = (e) => {
  birthTime.value = e.detail.value;
};

// 开始排盘
const startPaiPan = () => {
  if (!canSubmit.value) {
    uni.showToast({
      title: "请填写完整信息",
      icon: "none",
    });
    return;
  }

  // 跳转到结果页面，传递数据
  uni.navigateTo({
    url: `/pages/bazi/result?birthDate=${encodeURIComponent(
      birthDate.value
    )}&birthTime=${encodeURIComponent(
      birthTime.value
    )}&gender=${encodeURIComponent(
      gender.value
    )}&birthPlace=${encodeURIComponent(birthPlace.value)}`,
  });
};
</script>

<style lang="scss" scoped>
/* 表单卡片 */
.form-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;

  /* 表单区块 */
  .form-section {
    margin-bottom: 40rpx;

    .form-label {
      display: flex;
      align-items: center;
      gap: 12rpx;
      margin-bottom: 20rpx;
      font-size: 30rpx;
      color: #8b4513;
      font-weight: 600;

      .label-icon {
        font-size: 32rpx;
      }
    }

    /* 表单行 */
    .form-row {
      margin-bottom: 20rpx;

      /* 选择器 */
      .picker-input {
        width: 100%;
        /* 日期时间选择器样式 */
        .picker-display {
          width: 100%;
          height: 80rpx;
          line-height: 80rpx;
          padding: 0 24rpx;
          background: #faf8f3;
          border: 2rpx solid rgba(212, 165, 116, 0.3);
          border-radius: 12rpx;
          font-size: 28rpx;
          color: #5c3a21;
          box-sizing: border-box;
        }

        .picker-display:active {
          background: #f5f2eb;
        }
      }
    }

    .form-row:last-child {
      margin-bottom: 0;
    }

    /* 性别选择 */
    .gender-group {
      display: flex;
      gap: 24rpx;

      .gender-item {
        flex: 1;
        height: 80rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #faf8f3;
        border: 2rpx solid rgba(212, 165, 116, 0.3);
        border-radius: 12rpx;
        transition: all 0.3s ease;

        .gender-icon {
          font-size: 36rpx;
          margin-right: 8rpx;
        }

        .gender-text {
          font-size: 28rpx;
          color: #5c3a21;
          font-weight: 600;
        }
      }

      .gender-item.active {
        background: linear-gradient(135deg, #d4a574 0%, #c19a6b 100%);
        border-color: #d4a574;
        box-shadow: 0 4rpx 12rpx rgba(212, 165, 116, 0.3);

        .gender-icon {
          color: #ffffff;
        }

        .gender-text {
          color: #ffffff;
        }
      }
    }

    /* 提示信息 */
    .form-tip {
      display: flex;
      align-items: center;
      gap: 8rpx;
      margin-top: 12rpx;
      font-size: 24rpx;
      color: #9d7a5a;

      .tip-icon {
        font-size: 24rpx;
      }
    }
  }

  .form-section:last-child {
    margin-bottom: 0;
  }
}

.form-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(180deg, #d4a574, #c19a6b);
}

/* 按钮区域 */
.btn-area {
  margin-bottom: 40rpx;

  .cast-btn {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #d4a574 0%, #c19a6b 100%);
    color: #ffffff;
    font-size: 32rpx;
    font-weight: 600;
    border-radius: 16rpx;
    border: none;
    box-shadow: 0 4rpx 12rpx rgba(212, 165, 116, 0.3);
    letter-spacing: 4rpx;
    transition: all 0.3s ease;
  }

  .cast-btn:active {
    transform: scale(0.98);
    box-shadow: 0 2rpx 8rpx rgba(212, 165, 116, 0.4);
  }

  .cast-btn[disabled] {
    opacity: 0.6;
    background: linear-gradient(135deg, #b8a082 0%, #9d7a5a 100%);
  }
}
</style>
