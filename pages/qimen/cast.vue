<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header">
      <view class="title">奇门九宫学习</view>
      <view class="subtitle">学习方位学说 · 了解术数</view>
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
      <!-- 起局方式 -->
      <view class="form-section">
        <view class="form-label">
          <text class="label-icon"></text>
          <text>起局方式</text>
        </view>
        <view class="type-group">
          <view
            class="type-item"
            :class="{ active: type === 'dao' }"
            @click="type = 'dao'"
          >
            <text class="type-text">阴盘</text>
          </view>
          <view
            class="type-item"
            :class="{ active: type === 'chai' }"
            @click="type = 'chai'"
          >
            <text class="type-text">拆补</text>
          </view>
          <view
            class="type-item"
            :class="{ active: type === 'zhi' }"
            @click="type = 'zhi'"
          >
            <text class="type-text">置闰</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 生成九宫图按钮 -->
    <view class="btn-area">
      <button class="cast-btn" :disabled="!canSubmit" @click="startPaiPan">
        <text>生成九宫图</text>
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
import { ref, computed } from "vue";

const matter = ref("");
const type = ref("");

// 检查是否可以提交
const canSubmit = computed(() => {
  return matter.value && matter.value.trim().length > 0 && type.value;
});

// 获取当前时间
const getCurrentDateTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");

  return {
    date: `${year}-${month}-${day}`,
    time: `${hour}:${minute}`,
  };
};

// 即刻起盘
const startPaiPan = () => {
  if (!canSubmit.value) {
    uni.showToast({
      title: "请输入学习主题",
      icon: "none",
    });
    return;
  }

  // 获取当前时间
  const { date, time } = getCurrentDateTime();

  // 跳转到结果页面，传递数据
  uni.navigateTo({
    url: `/pages/qimen/result?matter=${encodeURIComponent(
      matter.value.trim()
    )}&type=${encodeURIComponent(type.value)}&date=${encodeURIComponent(
      date
    )}&time=${encodeURIComponent(time)}`,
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

    /* 性别选择 */
    .type-group {
      display: flex;
      gap: 24rpx;

      .type-item {
        flex: 1;
        height: 80rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #faf8f3;
        border: 2rpx solid rgba(212, 165, 116, 0.3);
        border-radius: 12rpx;
        transition: all 0.3s ease;

        .type-text {
          font-size: 28rpx;
          color: #5c3a21;
          font-weight: 600;
        }
      }

      .type-item.active {
        background: linear-gradient(135deg, #d4a574 0%, #c19a6b 100%);
        border-color: #d4a574;
        box-shadow: 0 4rpx 12rpx rgba(212, 165, 116, 0.3);

        .type-text {
          color: #ffffff;
        }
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
