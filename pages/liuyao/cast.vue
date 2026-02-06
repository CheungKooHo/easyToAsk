<template>
  <view class="page">
    <!-- 顶部标题 -->
    <view class="header">
      <view class="title">六爻易经学习</view>
      <view class="subtitle">学习传统卦象 · 体验文化</view>
      <view class="divider"></view>
    </view>

    <!-- 输入表单 -->
    <view class="form-card">
      <!-- 学习主题 -->
      <view class="form-section">
        <view class="form-label">
          <text class="label-icon">📝</text>
          <text>学习主题</text>
          <text class="required-mark">*</text>
        </view>
        <view class="form-row">
          <input
            v-model="matter"
            type="text"
            placeholder="请输入学习主题"
            class="input-field"
            maxlength="20"
          />
        </view>
      </view>
    </view>

    <!-- 已摇出的爻 -->
    <view v-if="yaos.length > 0" class="yao-box">
      <view
        v-for="(yao, index) in reversedYaos"
        :key="index"
        class="yao-item"
        :class="{ 'yao-item-last': index === 0 }"
      >
        <view class="yao-label">
          <text v-if="yao.originalIndex === 0">初爻</text>
          <text v-else-if="yao.originalIndex === 1">二爻</text>
          <text v-else-if="yao.originalIndex === 2">三爻</text>
          <text v-else-if="yao.originalIndex === 3">四爻</text>
          <text v-else-if="yao.originalIndex === 4">五爻</text>
          <text v-else-if="yao.originalIndex === 5">上爻</text>
        </view>
        <view class="yao-symbol">
          <!-- 显示三枚铜钱的结果 -->
          <view class="yao-coins">
            <view
              v-for="(coin, coinIndex) in yao.coins"
              :key="coinIndex"
              class="yao-coin"
              :class="{
                'coin-head': coin === 'head',
                'coin-tail': coin === 'tail',
              }"
            >
              <view class="yao-coin-face">
                <text v-if="coin === 'head'">正</text>
                <text v-else-if="coin === 'tail'">反</text>
              </view>
            </view>
          </view>
          <!-- 动爻标记 -->
          <view v-if="yao.type === 'laoyang'" class="change-mark">o</view>
          <view v-if="yao.type === 'laoyin'" class="change-mark">x</view>
        </view>
        <view class="yao-name">{{ yao.name }}</view>
      </view>
    </view>

    <!-- 铜钱摇卦区域 -->
    <view class="coin-area">
      <view v-if="yaos.length < 6">
        <view class="coin-title">第 {{ yaos.length + 1 }} 爻</view>

        <!-- 三枚铜钱 -->
        <view class="coins-container">
          <view
            v-for="(coin, index) in coins"
            :key="index"
            class="coin"
            :class="{
              'coin-rotating': isCasting,
              'coin-head': coin === 'head',
              'coin-tail': coin === 'tail',
            }"
          >
            <view class="coin-face">
              <text v-if="coin === 'head'">正</text>
              <text v-else-if="coin === 'tail'">反</text>
              <text v-else>?</text>
            </view>
          </view>
        </view>

        <!-- 模拟操作按钮 -->
        <button
          class="cast-btn"
          :disabled="isCasting || !canSubmit"
          @click="cast"
        >
          <text v-if="!isCasting">模拟操作</text>
          <text v-else>操作中...</text>
        </button>
      </view>

      <!-- 完成按钮 -->
      <button v-else class="cast-btn finish-btn" @click="finish">
        查看卦象
      </button>
    </view>

    <!-- 底部说明 -->
    <view class="footer">
      <view class="footer-line"></view>
      <view class="footer-text">传统文化学习，仅供参考</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";

const matter = ref("");
// 检查是否可以提交
const canSubmit = computed(() => {
  return matter.value && matter.value.trim().length > 0;
});
const yaos = ref([]);
const coins = ref([null, null, null]); // 三枚铜钱：null 表示未摇，'head' 表示正面，'tail' 表示反面
const isCasting = ref(false);

// 倒序显示已摇出的爻（上爻在上，初爻在下）
const reversedYaos = computed(() => {
  return yaos.value
    .map((yao, index) => ({ ...yao, originalIndex: index }))
    .reverse();
});

/**
 * 根据三枚铜钱的结果确定爻的类型
 * 老阳 (⚊o)：三个正面（算数九）- 动爻，要变阴
 * 少阳 (⚊)：一个反面两个正面（算数七）- 静爻，阳爻
 * 少阴 (⚋)：两个反面一个正面（算数八）- 静爻，阴爻
 * 老阴 (⚋x)：三个反面（算数六）- 动爻，要变阳
 */
const getYaoType = (coinResults) => {
  const headCount = coinResults.filter((c) => c === "head").length;
  const tailCount = coinResults.filter((c) => c === "tail").length;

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

// 摇卦
const cast = () => {
  if (!canSubmit.value) {
    uni.showToast({
      title: "请输入学习主题",
      icon: "none",
    });
    return;
  }
  if (isCasting.value || yaos.value.length >= 6) return;

  isCasting.value = true;
  coins.value = [null, null, null];

  // 铜钱旋转动画
  const rotateDuration = 1500; // 1.5秒
  const steps = 20;
  const stepDuration = rotateDuration / steps;

  let step = 0;
  const rotateInterval = setInterval(() => {
    step++;
    // 随机显示正反面，模拟旋转效果
    coins.value = coins.value.map(() => {
      return Math.random() > 0.5 ? "head" : "tail";
    });

    if (step >= steps) {
      clearInterval(rotateInterval);
      // 最终结果
      const finalResults = [
        Math.random() > 0.5 ? "head" : "tail",
        Math.random() > 0.5 ? "head" : "tail",
        Math.random() > 0.5 ? "head" : "tail",
      ];
      coins.value = finalResults;

      // 确定爻的类型
      const yaoResult = getYaoType(finalResults);
      // 保存铜钱结果
      yaoResult.coins = [...finalResults];
      yaos.value.push(yaoResult);

      // 延迟后重置状态
      setTimeout(() => {
        isCasting.value = false;
        coins.value = [null, null, null];
      }, 500);
    }
  }, stepDuration);
};

// 完成起卦
const finish = () => {
  if (yaos.value.length !== 6) return;

  // 传递完整的爻信息（包含 type, name, value, isChange）
  uni.navigateTo({
    url: `/pages/liuyao/result?matter=${encodeURIComponent(
      matter.value.trim()
    )}&yao=${JSON.stringify(yaos.value)}`,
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
    margin-bottom: 32rpx;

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

      .required-mark {
        color: #ff4d4f;
        font-size: 28rpx;
      }
    }

    /* 表单行 */
    .form-row {
      margin-bottom: 20rpx;

      /* 输入框样式 */
      .input-field {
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

      .input-field::placeholder {
        color: #b8a082;
      }
    }

    .form-row:last-child {
      margin-bottom: 0;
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

/* 已摇出的爻 */
.yao-box {
  margin-bottom: 60rpx;
  padding: 0 20rpx;

  .yao-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 24rpx;
    margin-bottom: 16rpx;
    background: #ffffff;
    border-radius: 16rpx;
    box-shadow: 0 2rpx 8rpx rgba(139, 69, 19, 0.06);
    border: 2rpx solid rgba(212, 165, 116, 0.15);
    transition: all 0.3s ease;

    .yao-label {
      font-size: 28rpx;
      color: #8b4513;
      font-weight: 600;
      min-width: 80rpx;
    }

    .yao-symbol {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;

      /* 已摇出的铜钱展示 */
      .yao-coins {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16rpx;

        .yao-coin {
          width: 60rpx;
          height: 60rpx;
          border-radius: 50%;
          background: linear-gradient(135deg, #d4a574 0%, #c19a6b 100%);
          border: 3rpx solid #8b4513;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2rpx 6rpx rgba(139, 69, 19, 0.2);
          position: relative;

          .yao-coin-face {
            font-size: 20rpx;
            font-weight: bold;
            color: #5c3a21;
            text-shadow: 1rpx 1rpx 2rpx rgba(0, 0, 0, 0.1);
          }
        }

        .yao-coin.coin-head {
          background: linear-gradient(135deg, #f5d76e 0%, #d4a574 100%);
        }

        .yao-coin.coin-tail {
          background: linear-gradient(135deg, #c19a6b 0%, #a0825a 100%);
        }
      }

      /* 动爻标记 */
      .change-mark {
        position: absolute;
        top: -12rpx;
        left: 50%;
        transform: translateX(-50%);
        font-size: 28rpx;
        color: #d4a574;
        font-weight: bold;
        background: rgba(255, 255, 255, 0.9);
        width: 40rpx;
        height: 40rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2rpx 8rpx rgba(212, 165, 116, 0.3);
        line-height: 1;
      }
    }

    .yao-name {
      font-size: 26rpx;
      color: #9d7a5a;
      min-width: 100rpx;
      text-align: right;
    }
  }

  .yao-item-last {
    border-color: rgba(212, 165, 116, 0.4);
    box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.12);
  }
}

/* 铜钱摇卦区域 */
.coin-area {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 50rpx 40rpx;
  box-shadow: 0 4rpx 16rpx rgba(139, 69, 19, 0.1);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  margin-bottom: 40rpx;

  .coin-title {
    font-size: 32rpx;
    color: #8b4513;
    font-weight: 600;
    text-align: center;
    margin-bottom: 40rpx;
    letter-spacing: 2rpx;
  }

  .coins-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30rpx;
    margin-bottom: 50rpx;

    .coin {
      width: 120rpx;
      height: 120rpx;
      border-radius: 50%;
      background: linear-gradient(135deg, #d4a574 0%, #c19a6b 100%);
      border: 4rpx solid #8b4513;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.2);
      position: relative;
      transition: all 0.3s ease;

      .coin-face {
        font-size: 32rpx;
        font-weight: bold;
        color: #5c3a21;
        text-shadow: 1rpx 1rpx 2rpx rgba(0, 0, 0, 0.1);
      }
    }

    .coin-rotating {
      animation: coinRotate 0.15s infinite;
    }

    @keyframes coinRotate {
      0% {
        transform: rotateY(0deg);
      }
      50% {
        transform: rotateY(180deg);
      }
      100% {
        transform: rotateY(360deg);
      }
    }

    .coin-head {
      background: linear-gradient(135deg, #f5d76e 0%, #d4a574 100%);
    }

    .coin-tail {
      background: linear-gradient(135deg, #c19a6b 0%, #a0825a 100%);
    }
  }

  /* 摇卦按钮 */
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

  .finish-btn {
    background: linear-gradient(135deg, #8b4513 0%, #6b3410 100%);
    box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.3);
  }

  .finish-btn:active {
    box-shadow: 0 2rpx 8rpx rgba(139, 69, 19, 0.4);
  }
}
</style>
