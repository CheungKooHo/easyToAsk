<script>
export default {
  onLaunch: function () {
    console.log("App Launch");
  },
  onShow: function () {
    console.log("App Show");
  },
  onHide: function () {
    console.log("App Hide");
  },
};
</script>

<style lang="scss">
/*每个页面公共css */
.page {
  min-height: 100vh;
  background: linear-gradient(180deg, #faf8f3 0%, #f5f2eb 100%);
  padding: 60rpx 40rpx 40rpx;

  /* 顶部标题区域 */
  .header {
    text-align: center;
    margin-bottom: 50rpx;

    .title {
      font-size: 56rpx;
      font-weight: bold;
      color: #8b4513;
      margin-bottom: 16rpx;
      letter-spacing: 4rpx;
      text-shadow: 2rpx 2rpx 4rpx rgba(139, 69, 19, 0.1);
    }

    .subtitle {
      font-size: 26rpx;
      color: #9d7a5a;
      margin-bottom: 24rpx;
      letter-spacing: 2rpx;
    }

    .divider {
      width: 120rpx;
      height: 4rpx;
      background: linear-gradient(90deg, transparent, #d4a574, transparent);
      margin: 0 auto;
      border-radius: 2rpx;
    }
  }

  /* 底部说明 */
  .footer {
    margin-top: 60rpx;
    text-align: center;

    .footer-line {
      width: 200rpx;
      height: 2rpx;
      background: linear-gradient(90deg, transparent, #d4a574, transparent);
      margin: 0 auto 24rpx;
      border-radius: 1rpx;
    }

    .footer-text {
      font-size: 22rpx;
      color: #b8a082;
      letter-spacing: 1rpx;
      line-height: 1.6;
    }
  }
}
</style>
