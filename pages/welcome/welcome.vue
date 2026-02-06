<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header">
      <view class="logo">易问</view>
      <view class="title">传统文化学习平台</view>
      <view class="subtitle">探索中华智慧 · 传承文化经典</view>
      <view class="divider"></view>
    </view>

    <!-- 说明内容 -->
    <view class="content">
      <view class="section">
        <view class="section-title">📚 学习目的</view>
        <view class="section-text">
          本应用致力于传统文化的学习与研究，帮助用户了解易经、天干地支等中华传统文化知识体系。
        </view>
      </view>

      <view class="section">
        <view class="section-title">🎓 教育性质</view>
        <view class="section-text">
          所有内容仅作文化学习和学术研究之用，不构成任何形式的人生指导或决策建议。
        </view>
      </view>

      <view class="section">
        <view class="section-title">⚖️ 理性对待</view>
        <view class="section-text">
          请保持理性思考，将内容视为传统文化知识的呈现，不应过度解读或依赖。
        </view>
      </view>

      <view class="agreement">
        <view class="agreement-title">使用声明</view>
        <view class="agreement-content">
          使用本应用即表示您理解并同意：本应用内容基于传统文化知识生成，仅供文化学习参考，不作为任何决策依据。用户应独立思考，理性判断，自行承担使用本应用的一切后果。
        </view>
      </view>
    </view>

    <!-- 底部按钮 -->
    <view class="footer">
      <button class="enter-btn" @click="enter">
        <view class="btn-text">我已了解，进入学习</view>
      </button>
      <view class="footer-tip">继续使用即表示同意以上声明</view>
    </view>
  </view>
</template>

<script setup>
const enter = () => {
  // 跳转到主页面
  uni.redirectTo({
    url: "/pages/index/index"
  });
};
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(180deg, #faf8f5 0%, #f5f0ea 100%);
  padding: 60rpx 40rpx 40rpx;
  display: flex;
  flex-direction: column;
}

/* 顶部标题区域 */
.header {
  text-align: center;
  margin-bottom: 60rpx;

  .logo {
    font-size: 88rpx;
    font-weight: 700;
    color: #8b4513;
    letter-spacing: 12rpx;
    margin-bottom: 24rpx;
    text-shadow: 2rpx 2rpx 8rpx rgba(139, 69, 19, 0.1);
  }

  .title {
    font-size: 36rpx;
    font-weight: 600;
    color: #5c3a21;
    margin-bottom: 16rpx;
    letter-spacing: 2rpx;
  }

  .subtitle {
    font-size: 28rpx;
    color: #9d7a5a;
    letter-spacing: 1rpx;
    margin-bottom: 32rpx;
  }

  .divider {
    width: 120rpx;
    height: 4rpx;
    background: linear-gradient(90deg, transparent, #d4a574, transparent);
    margin: 0 auto;
  }
}

/* 内容区域 */
.content {
  flex: 1;

  .section {
    margin-bottom: 40rpx;
    background: #ffffff;
    border-radius: 16rpx;
    padding: 32rpx 28rpx;
    box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.06);
    border-left: 6rpx solid #d4a574;

    .section-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #5c3a21;
      margin-bottom: 16rpx;
      display: flex;
      align-items: center;
      gap: 8rpx;
    }

    .section-text {
      font-size: 28rpx;
      color: #7a5c42;
      line-height: 1.8;
      letter-spacing: 0.5rpx;
    }
  }

  .agreement {
    background: #fff9f0;
    border-radius: 16rpx;
    padding: 32rpx 28rpx;
    border: 2rpx solid #e8d5c0;
    margin-top: 20rpx;

    .agreement-title {
      font-size: 30rpx;
      font-weight: 600;
      color: #8b4513;
      margin-bottom: 16rpx;
      text-align: center;
    }

    .agreement-content {
      font-size: 26rpx;
      color: #8b6f47;
      line-height: 1.8;
      text-align: justify;
      letter-spacing: 0.5rpx;
    }
  }
}

/* 底部按钮 */
.footer {
  padding-top: 40rpx;

  .enter-btn {
    width: 100%;
    height: 96rpx;
    background: linear-gradient(135deg, #8b4513 0%, #a0522d 100%);
    border-radius: 48rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8rpx 24rpx rgba(139, 69, 19, 0.3);
    border: none;
    transition: all 0.3s ease;

    .btn-text {
      font-size: 32rpx;
      font-weight: 600;
      color: #ffffff;
      letter-spacing: 2rpx;
    }
  }

  .enter-btn:active {
    transform: scale(0.98);
    box-shadow: 0 4rpx 16rpx rgba(139, 69, 19, 0.25);
  }

  .footer-tip {
    text-align: center;
    font-size: 24rpx;
    color: #b8956f;
    margin-top: 24rpx;
    letter-spacing: 0.5rpx;
  }
}
</style>
