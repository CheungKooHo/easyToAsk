<template>
  <view class="page">
    <!-- 顶部标题 -->
    <view class="header">
      <view class="title">六十四卦学习</view>
      <view class="subtitle">学习卦象含义 · 了解文化</view>
      <view class="divider"></view>
    </view>

    <!-- 签筒区域 -->
    <view class="qian-tong-area">
      <view
        class="qian-tong-container"
        :class="{ 'qian-tong-shaking': isShaking }"
      >
        <!-- 签筒 -->
        <view class="qian-tong">
          <view class="qian-tong-body">
            <!-- 签筒上的装饰 -->
            <view class="qian-tong-pattern"></view>
            <view class="qian-tong-pattern"></view>
            <view class="qian-tong-pattern"></view>
          </view>
          <!-- 签筒口 -->
          <view class="qian-tong-mouth"></view>
        </view>

        <!-- 摇出的签（动画效果） -->
        <view v-if="isShaking" class="qian-flying">
          <view
            v-for="(qian, index) in shakingQians"
            :key="index"
            class="qian-item"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            {{ qian }}
          </view>
        </view>

        <!-- 最终摇出的签 -->
        <view v-if="resultGua && !isShaking" class="qian-result">
          <view class="qian-result-content">
            <view class="qian-result-name">{{ resultGua }}</view>
          </view>
        </view>
      </view>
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

    <!-- 随机抽取按钮 -->
    <view class="btn-area">
      <button
        v-if="!resultGua"
        class="cast-btn"
        :disabled="isShaking || !canSubmit"
        @click="cast"
      >
        <text v-if="!isShaking">随机抽取</text>
        <text v-else>抽取中...</text>
      </button>
      <button
        v-else
        class="cast-btn view-btn"
        @click.stop="viewResult"
        @tap.stop="viewResult"
      >
        查看卦象说明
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
import { gua64Map } from "@/utils/gua64";

const matter = ref("");
// 检查是否可以提交
const canSubmit = computed(() => {
  return matter.value && matter.value.trim().length > 0;
});
const isShaking = ref(false);
const resultGua = ref("");
const shakingQians = ref([]);

// 获取所有64卦的名称数组
const getAllGuas = () => {
  return Object.values(gua64Map);
};

// 摇签
const cast = () => {
  if (!canSubmit.value) {
    uni.showToast({
      title: "请输入学习主题",
      icon: "none",
    });
    return;
  }
  if (isShaking.value) return;

  isShaking.value = true;
  resultGua.value = "";

  // 生成随机签的显示（用于动画效果）
  const allGuas = getAllGuas();
  shakingQians.value = [];
  const animationSteps = 15; // 动画步数

  let step = 0;
  const shakeInterval = setInterval(() => {
    step++;
    // 随机显示几个卦名，模拟签在签筒中
    const randomCount = Math.floor(Math.random() * 3) + 2; // 2-4个
    shakingQians.value = [];
    for (let i = 0; i < randomCount; i++) {
      const randomIndex = Math.floor(Math.random() * allGuas.length);
      shakingQians.value.push(allGuas[randomIndex]);
    }

    if (step >= animationSteps) {
      clearInterval(shakeInterval);
      // 最终结果
      const finalIndex = Math.floor(Math.random() * allGuas.length);
      resultGua.value = allGuas[finalIndex];

      // 延迟后停止动画
      setTimeout(() => {
        isShaking.value = false;
        shakingQians.value = [];
      }, 500);
    }
  }, 100);
};

// 查看卦辞
const viewResult = () => {
  console.log("viewResult 被调用", resultGua.value);
  if (!resultGua.value) {
    console.warn("resultGua 为空");
    uni.showToast({
      title: "请先随机抽取",
      icon: "none",
    });
    return;
  }

  const url = `/pages/gua64/result?matter=${encodeURIComponent(
    matter.value.trim()
  )}&guaName=${encodeURIComponent(resultGua.value)}`;
  console.log("跳转URL:", url);

  uni.navigateTo({
    url: url,
    fail: (err) => {
      console.error("跳转失败", err);
      uni.showToast({
        title: "跳转失败，请检查页面路径",
        icon: "none",
      });
    },
  });
};
</script>

<style lang="scss" scoped>
/* 签筒区域 */
.qian-tong-area {
  margin-bottom: 60rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400rpx;
  position: relative;
  z-index: 1;

  .qian-tong-container {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    /* 签筒 */
    .qian-tong {
      position: relative;
      width: 200rpx;
      height: 320rpx;
      margin-bottom: 40rpx;

      .qian-tong-body {
        width: 100%;
        height: 280rpx;
        background: linear-gradient(
          180deg,
          #8b4513 0%,
          #6b3410 50%,
          #5c3a21 100%
        );
        border-radius: 20rpx 20rpx 8rpx 8rpx;
        box-shadow: 0 8rpx 20rpx rgba(139, 69, 19, 0.3),
          inset 0 2rpx 4rpx rgba(255, 255, 255, 0.1);
        position: relative;
        overflow: hidden;

        /* 签筒装饰图案 */
        .qian-tong-pattern {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 2rpx;
          height: 40rpx;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 1rpx;
        }

        .qian-tong-pattern:nth-child(1) {
          top: 30rpx;
        }

        .qian-tong-pattern:nth-child(2) {
          top: 50%;
          transform: translate(-50%, -50%);
        }

        .qian-tong-pattern:nth-child(3) {
          bottom: 30rpx;
        }
      }

      /* 签筒口 */
      .qian-tong-mouth {
        width: 100%;
        height: 40rpx;
        background: linear-gradient(180deg, #a0825a 0%, #8b4513 100%);
        border-radius: 20rpx 20rpx 0 0;
        box-shadow: 0 -4rpx 8rpx rgba(0, 0, 0, 0.2);
        position: relative;
      }

      .qian-tong-mouth::before {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 60%;
        height: 4rpx;
        background: rgba(0, 0, 0, 0.2);
        border-radius: 2rpx;
      }
    }

    /* 飞出的签（动画效果） */
    .qian-flying {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8rpx;
      z-index: 10;

      .qian-item {
        padding: 8rpx 20rpx;
        background: linear-gradient(135deg, #f5d76e 0%, #d4a574 100%);
        border: 2rpx solid #8b4513;
        border-radius: 8rpx;
        font-size: 24rpx;
        color: #5c3a21;
        font-weight: 600;
        box-shadow: 0 4rpx 8rpx rgba(139, 69, 19, 0.2);
        animation: flyOut 0.3s ease-out forwards;
        opacity: 0;
      }

      @keyframes flyOut {
        0% {
          opacity: 0;
          transform: translateY(0) scale(0.8);
        }
        50% {
          opacity: 1;
          transform: translateY(-20rpx) scale(1);
        }
        100% {
          opacity: 0;
          transform: translateY(-40rpx) scale(0.8);
        }
      }
    }

    /* 最终摇出的签 */
    .qian-result {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 5;
      animation: resultAppear 0.5s ease-out;
      pointer-events: none;

      .qian-result-content {
        background: linear-gradient(135deg, #ffffff 0%, #faf8f3 100%);
        border: 4rpx solid #d4a574;
        border-radius: 16rpx;
        padding: 32rpx 48rpx;
        box-shadow: 0 8rpx 24rpx rgba(139, 69, 19, 0.3);
        position: relative;
        min-width: 240rpx;
        text-align: center;

        .qian-result-name {
          font-size: 36rpx;
          font-weight: bold;
          color: #8b4513;
          letter-spacing: 2rpx;
          text-shadow: 1rpx 1rpx 2rpx rgba(139, 69, 19, 0.1);
        }
      }

      .qian-result-content::before {
        content: "";
        position: absolute;
        top: -2rpx;
        left: -2rpx;
        right: -2rpx;
        bottom: -2rpx;
        background: linear-gradient(135deg, #d4a574, #c19a6b);
        border-radius: 16rpx;
        z-index: -1;
        opacity: 0.3;
      }
    }

    @keyframes resultAppear {
      0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.5);
      }
      100% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
      }
    }
  }

  /* 签筒摇晃动画 */
  .qian-tong-shaking {
    animation: shake 0.1s infinite;
  }

  @keyframes shake {
    0%,
    100% {
      transform: translateX(0) rotate(0deg);
    }
    25% {
      transform: translateX(-8rpx) rotate(-2deg);
    }
    75% {
      transform: translateX(8rpx) rotate(2deg);
    }
  }
}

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

/* 按钮区域 */
.btn-area {
  margin-bottom: 40rpx;
  position: relative;
  z-index: 20;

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

  .view-btn {
    background: linear-gradient(135deg, #8b4513 0%, #6b3410 100%);
    box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.3);
  }

  .view-btn:active {
    box-shadow: 0 2rpx 8rpx rgba(139, 69, 19, 0.4);
  }
}
</style>
