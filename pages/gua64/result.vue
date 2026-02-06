<template>
  <view class="page">
    <!-- 顶部标题 -->
    <view class="header">
      <view class="title">卦象展示</view>
      <view class="subtitle">传统文化 · 学习参考</view>
      <view class="divider"></view>
    </view>

    <!-- 卦象展示 -->
    <view class="gua-display">
      <view class="yao-box">
        <view
          v-for="(item, i) in reversedYaos"
          :key="i"
          class="yao-item"
          :class="getYaoClass(item.originalIndex)"
        >
          <view class="yao-label">
            <text v-if="item.originalIndex === 0">初爻</text>
            <text v-else-if="item.originalIndex === 1">二爻</text>
            <text v-else-if="item.originalIndex === 2">三爻</text>
            <text v-else-if="item.originalIndex === 3">四爻</text>
            <text v-else-if="item.originalIndex === 4">五爻</text>
            <text v-else-if="item.originalIndex === 5">上爻</text>
          </view>
          <view class="yao-symbol">
            <!-- 阳爻：实线 -->
            <view v-if="item.value === 1" class="yao-yang"></view>
            <!-- 阴爻：两条短线 -->
            <view v-else class="yao-yin">
              <view class="yin-segment"></view>
              <view class="yin-gap"></view>
              <view class="yin-segment"></view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 卦象信息 -->
    <view class="info-card">
      <view class="info-item">
        <view class="info-label">上卦</view>
        <view class="info-value">{{ upperGua.name }}</view>
      </view>
      <view class="info-divider"></view>
      <view class="info-item">
        <view class="info-label">下卦</view>
        <view class="info-value">{{ lowerGua.name }}</view>
      </view>
      <view class="info-divider"></view>
      <view class="info-item">
        <view class="info-label">本卦</view>
        <view class="info-value gua-name">{{ guaName }}</view>
      </view>
    </view>

    <!-- 易经卦辞 -->
    <view v-if="guaCi.guaCi" class="guaci-card">
      <view class="guaci-title">
        <text class="guaci-icon">📜</text>
        <text>易经卦辞</text>
      </view>
      <view class="guaci-content">
        <view class="guaci-text">{{ guaCi.guaCi }}</view>
        <view v-if="guaCi.tuan" class="guaci-tuan">{{ guaCi.tuan }}</view>
      </view>
    </view>

    <!-- 解析按钮 -->
    <view class="btn-area">
      <view class="btn-tip" v-if="rewardType === 'ad'">
        <text class="tip-icon">📺</text>
        <text class="tip-text">观看视频后即可查看分析</text>
      </view>
      <view class="btn-tip" v-else>
        <text class="tip-icon">📮</text>
        <text class="tip-text">分享好友后即可查看分析</text>
      </view>
      <button
        v-if="rewardType === 'ad'"
        class="analysis-btn"
        @click="goAnalysis"
      >
        <text class="btn-text">查看分析</text>
        <text class="btn-icon">›</text>
      </button>
      <button
        v-else
        class="analysis-btn"
        open-type="share"
        @click="goAnalysis"
        id="share-btn"
      >
        <text class="btn-text">查看分析</text>
        <text class="btn-icon">›</text>
      </button>
    </view>

    <!-- 底部说明 -->
    <view class="footer">
      <view class="footer-line"></view>
      <view class="footer-text">本内容基于传统文化知识展示，仅供娱乐学习参考，不具有预测功能</view>
    </view>
  </view>
</template>

<script setup>
import { onShareAppMessage, onLoad, onShow } from "@dcloudio/uni-app";
import { ref, computed } from "vue";
import { gua64Map } from "@/utils/gua64";
import { getGuaCi } from "@/utils/yijing";
import { useReward } from "@/composables/useReward";
const { runRewardTask, checkRewardStatus, getShareConfig, rewardType } =
  useReward();

const matter = ref("");
const yaos = ref([]);
const lowerGua = ref({});
const upperGua = ref({});
const guaName = ref("");

// 倒序显示已摇出的爻（上爻在上，初爻在下）
const reversedYaos = computed(() => {
  return yaos.value
    .map((value, index) => ({ value, originalIndex: index }))
    .reverse();
});

// 八卦对应的三爻
const baguaYaoMap = {
  qian: [1, 1, 1], // 乾
  kun: [0, 0, 0], // 坤
  zhen: [0, 0, 1], // 震
  kan: [0, 1, 0], // 坎
  gen: [0, 1, 1], // 艮
  xun: [1, 0, 0], // 巽
  li: [1, 0, 1], // 离
  dui: [1, 1, 0], // 兑
};

// 八卦名称映射
const baguaNameMap = {
  qian: "乾",
  kun: "坤",
  zhen: "震",
  kan: "坎",
  gen: "艮",
  xun: "巽",
  li: "离",
  dui: "兑",
};

// 从卦名获取卦象
const getYaosFromGuaName = (guaName) => {
  // 从 gua64Map 中找到对应的 key
  let guaKey = null;
  for (const [key, value] of Object.entries(gua64Map)) {
    if (value === guaName) {
      guaKey = key;
      break;
    }
  }

  if (!guaKey) {
    return null;
  }

  // 解析 key，格式为 "上卦_下卦"
  const [upperKey, lowerKey] = guaKey.split("_");
  const upperYao = baguaYaoMap[upperKey] || [];
  const lowerYao = baguaYaoMap[lowerKey] || [];

  return {
    yaos: [...lowerYao, ...upperYao], // 下卦在前，上卦在后
    upperGua: { key: upperKey, name: baguaNameMap[upperKey] },
    lowerGua: { key: lowerKey, name: baguaNameMap[lowerKey] },
  };
};

// 获取爻的样式类
const getYaoClass = (index) => {
  if (index === 0) return "yao-chu";
  if (index === 5) return "yao-shang";
  return "";
};

// 获取卦辞
const guaCi = computed(() => {
  if (!guaName.value) return { guaCi: "", tuan: "" };
  return getGuaCi(guaName.value);
});

// 配合原生分享钩子
onShareAppMessage((res) => {
  return getShareConfig();
});

const goAnalysis = () => {
  runRewardTask(toAnalysis);
};

const toAnalysis = () => {
  uni.navigateTo({
    url: `/pages/gua64/analysis?matter=${
      matter.value
    }&guaName=${encodeURIComponent(guaName.value)}&yao=${JSON.stringify(
      yaos.value
    )}&upperGua=${encodeURIComponent(
      upperGua.value.name || ""
    )}&lowerGua=${encodeURIComponent(lowerGua.value.name || "")}`,
  });
};

onLoad((query) => {
  guaName.value = decodeURIComponent(query.guaName || "");
  matter.value = query.matter;

  // 从卦名获取卦象
  const guaData = getYaosFromGuaName(guaName.value);
  if (guaData) {
    yaos.value = guaData.yaos;
    upperGua.value = guaData.upperGua;
    lowerGua.value = guaData.lowerGua;
  } else {
    uni.showToast({
      title: "卦象数据错误",
      icon: "none",
    });
  }
});

onShow(() => {
  checkRewardStatus();
});
</script>

<style lang="scss" scoped>
/* 卦象展示 */
.gua-display {
  margin-bottom: 40rpx;
}

.yao-box {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
}

.yao-item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rpx 0;
  gap: 20rpx;
}

.yao-label {
  font-size: 24rpx;
  color: #9d7a5a;
  min-width: 80rpx;
  text-align: right;
}

.yao-symbol {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60rpx;
  min-height: 60rpx;
}

/* 阳爻：实线 */
.yao-yang {
  width: 100%;
  max-width: 360rpx;
  height: 10rpx;
  background: linear-gradient(180deg, #8b4513 0%, #6b3410 100%);
  border-radius: 5rpx;
  box-shadow: 0 2rpx 6rpx rgba(139, 69, 19, 0.25);
  position: relative;
}

.yao-yang::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 5rpx 5rpx 0 0;
}

/* 阴爻：两条短线 */
.yao-yin {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 360rpx;
  gap: 24rpx;
}

.yin-segment {
  flex: 1;
  height: 10rpx;
  background: linear-gradient(180deg, #5c3a21 0%, #3d2515 100%);
  border-radius: 5rpx;
  box-shadow: 0 2rpx 6rpx rgba(92, 58, 33, 0.25);
  position: relative;
}

.yin-segment::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3rpx;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 5rpx 5rpx 0 0;
}

.yin-gap {
  width: 24rpx;
  height: 10rpx;
  background: transparent;
  flex-shrink: 0;
}

.yao-chu .yao-label,
.yao-shang .yao-label {
  color: #8b4513;
  font-weight: 600;
}

/* 卦象信息卡片 */
.info-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 28rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;
}

.info-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(180deg, #d4a574, #c19a6b);
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 0;
}

.info-label {
  font-size: 28rpx;
  color: #9d7a5a;
  letter-spacing: 1rpx;
}

.info-value {
  font-size: 32rpx;
  color: #5c3a21;
  font-weight: 600;
}

.gua-name {
  font-size: 36rpx;
  color: #8b4513;
  font-weight: bold;
}

.info-divider {
  height: 1rpx;
  background: linear-gradient(90deg, transparent, #d4a574, transparent);
  margin: 8rpx 0;
}

/* 易经卦辞卡片 */
.guaci-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 28rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
}

.guaci-title {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 24rpx;
  font-size: 30rpx;
  color: #8b4513;
  font-weight: 600;
}

.guaci-icon {
  font-size: 32rpx;
}

.guaci-content {
  line-height: 48rpx;
}

.guaci-text {
  font-size: 28rpx;
  color: #5c3a21;
  margin-bottom: 16rpx;
  letter-spacing: 1rpx;
}

.guaci-tuan {
  font-size: 26rpx;
  color: #9d7a5a;
  line-height: 44rpx;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid rgba(212, 165, 116, 0.2);
  letter-spacing: 0.5rpx;
}

/* 解卦按钮区域 */
.btn-area {
  margin-bottom: 40rpx;
}

.btn-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  margin-bottom: 20rpx;
  padding: 16rpx;
  background: rgba(212, 165, 116, 0.1);
  border-radius: 12rpx;
}

.tip-icon {
  font-size: 28rpx;
}

.tip-text {
  font-size: 24rpx;
  color: #9d7a5a;
  letter-spacing: 1rpx;
}

.analysis-btn {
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  transition: all 0.3s ease;
}

.analysis-btn:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 8rpx rgba(212, 165, 116, 0.4);
}

.btn-text {
  font-size: 32rpx;
}

.btn-icon {
  font-size: 40rpx;
  font-weight: 300;
}
</style>
