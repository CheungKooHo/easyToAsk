<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header">
      <view class="title">易问</view>
      <view class="subtitle">传统文化学习 · 知识探索</view>
      <view class="divider"></view>
    </view>

    <!-- 功能列表 -->
    <view class="list">
      <view class="item" @click="go('liuyao')">
        <view class="item-icon">☰</view>
        <view class="item-content">
          <view class="item-name">六爻易经</view>
          <view class="item-desc">学习易经卦象 · 了解传统智慧</view>
        </view>
        <view class="item-arrow">›</view>
      </view>

      <view class="item" @click="go('gua64')">
        <view class="item-icon">☷</view>
        <view class="item-content">
          <view class="item-name">六十四卦</view>
          <view class="item-desc">探索卦象含义 · 研读易经文化</view>
        </view>
        <view class="item-arrow">›</view>
      </view>

      <view class="item" @click="go('bazi')">
        <view class="item-icon">-</view>
        <view class="item-content">
          <view class="item-name">天干地支</view>
          <view class="item-desc">学习历法知识 · 了解阴阳五行</view>
        </view>
        <view class="item-arrow">›</view>
      </view>

      <view class="item" @click="go('qimen')">
        <view class="item-icon">☯</view>
        <view class="item-content">
          <view class="item-name">奇门九宫</view>
          <view class="item-desc">研究方位学说 · 探索术数文化</view>
        </view>
        <view class="item-arrow">›</view>
      </view>

      <button open-type="contact" class="item contact-item-btn">
        <view class="item-icon">🎧</view>
        <view class="item-content">
          <view class="item-name">联系客服</view>
          <view class="item-desc">文化交流 · 学习咨询</view>
        </view>
        <view class="item-arrow">›</view>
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
const go = (type) => {
  if (type === "liuyao") {
    uni.navigateTo({ url: "/pages/liuyao/cast" });
  } else if (type === "gua64") {
    uni.navigateTo({ url: "/pages/gua64/cast" });
  } else if (type === "bazi") {
    uni.navigateTo({ url: "/pages/bazi/cast" });
  } else if (type === "qimen") {
    uni.navigateTo({ url: "/pages/qimen/cast" });
  }
};
</script>

<style lang="scss" scoped>
/* 顶部标题区域 */
.header {
  margin-bottom: 80rpx;

  .title {
    font-size: 72rpx;
    margin-bottom: 20rpx;
    letter-spacing: 8rpx;
  }

  .subtitle {
    margin-bottom: 30rpx;
  }
}

/* 功能列表 */
.list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;

  /* 现有的 .item 样式应该已经有了，这里补充针对 button 的重置 */
  .contact-item-btn {
    /* 清除 button 默认样式 */
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    line-height: inherit;
    text-align: left;
    display: flex; /* 保持与 .item 一致的布局 */
    width: 100%;
    border-radius: 0;
  }

  .item {
    display: flex;
    align-items: center;
    padding: 32rpx 28rpx;
    background: #ffffff;
    border-radius: 20rpx;
    box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
    border: 2rpx solid rgba(212, 165, 116, 0.2);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;

    .item-icon {
      font-size: 48rpx;
      color: #8b4513;
      margin-right: 24rpx;
      width: 80rpx;
      text-align: center;
      font-weight: normal;
    }

    .item-content {
      flex: 1;

      .item-name {
        font-size: 34rpx;
        font-weight: 600;
        color: #5c3a21;
        margin-bottom: 8rpx;
        letter-spacing: 1rpx;
      }

      .item-desc {
        font-size: 24rpx;
        color: #9d7a5a;
        letter-spacing: 0.5rpx;
      }
    }

    .item-arrow {
      font-size: 40rpx;
      color: #d4a574;
      font-weight: 300;
      margin-left: 16rpx;
    }
  }

  .item::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    width: 6rpx;
    height: 100%;
    background: linear-gradient(180deg, #d4a574, #c19a6b);
  }

  .item:active {
    transform: scale(0.98);
    box-shadow: 0 2rpx 8rpx rgba(139, 69, 19, 0.12);
  }
}

/* 底部说明 */
.footer {
  margin-top: 100rpx;
}
</style>
