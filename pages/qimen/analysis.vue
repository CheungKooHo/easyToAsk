<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header">
      <view class="title">奇门解析</view>
      <view class="subtitle">AI 智能解读 · 理性参考</view>
      <view class="divider"></view>
    </view>

    <!-- 奇门信息卡片 -->
    <view class="qimen-card">
      <view class="qimen-label">局数</view>
      <view class="qimen-content">{{ qimenInfo.juText }}</view>
    </view>

    <!-- 解析内容 -->
    <view class="content-card">
      <view v-if="!explainText" class="loading-placeholder">
        <view class="loading-text">正在分析中，请稍候...</view>
      </view>
      <rich-text
        v-else
        :nodes="htmlContent"
        class="markdown-content"
      ></rich-text>
    </view>

    <!-- 底部说明 -->
    <view class="footer">
      <view class="footer-line"></view>
      <view class="footer-text">本内容基于传统文化生成，仅供参考</view>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from "@dcloudio/uni-app";
import { ref, computed } from "vue";
import { explainQimen } from "@/utils/aiExplain";
import { markdownToHtml } from "@/utils/markdown";

const qimenInfo = ref({
  juText: "",
});
const explainText = ref("");

// 将 Markdown 文本转换为 HTML
const htmlContent = computed(() => {
  if (!explainText.value) return "";
  return markdownToHtml(explainText.value);
});

onLoad((query) => {
  try {
    const dataStr = decodeURIComponent(query.data || "{}");
    const data = JSON.parse(dataStr);

    if (!data.juText) {
      uni.showToast({
        title: "奇门数据错误",
        icon: "none",
      });
      return;
    }

    // 保存奇门信息用于显示
    qimenInfo.value = {
      juText: data.juText,
    };

    // 调用云函数进行奇门解析
    explainQimen(data)
      .then((text) => {
        explainText.value = text;
      })
      .catch((err) => {
        console.error("解析失败", err);

        let errorMsg = "解析失败，请稍后重试";
        if (err.message && err.message.includes("超时")) {
          errorMsg = "请求超时，AI 响应较慢，请稍后重试";
        } else if (err.message && err.message.includes("未关联服务空间")) {
          errorMsg = "请先在 HBuilderX 中关联 uniCloud 服务空间";
        } else if (err.message) {
          errorMsg = err.message;
        }

        uni.showToast({
          title: errorMsg,
          icon: "none",
          duration: 3000,
        });
        explainText.value = "解析服务暂时不可用，请稍后重试。";
      })
      .finally(() => {
        uni.hideLoading();
      });
  } catch (error) {
    console.error("页面加载错误", error);
    uni.showToast({
      title: "数据解析失败",
      icon: "none",
    });
  }
});
</script>

<style lang="scss" scoped>
/* 奇门信息卡片 */
.qimen-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 28rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;

  .qimen-label {
    font-size: 28rpx;
    color: #9d7a5a;
    letter-spacing: 1rpx;
    margin-bottom: 16rpx;
  }

  .qimen-content {
    font-size: 36rpx;
    color: #8b4513;
    font-weight: bold;
    letter-spacing: 2rpx;
  }
}

.qimen-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(180deg, #d4a574, #c19a6b);
}

/* 解析内容卡片 */
.content-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;
  min-height: 200rpx;

  .loading-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 200rpx;
  }

  .loading-text {
    font-size: 28rpx;
    color: #9d7a5a;
    letter-spacing: 1rpx;
  }

  .markdown-content {
    word-wrap: break-word;
    word-break: break-all;
    font-size: 28rpx;
    line-height: 48rpx;
    color: #5c3a21;
    letter-spacing: 0.5rpx;
  }
}

.content-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(180deg, #d4a574, #c19a6b);
}
</style>
