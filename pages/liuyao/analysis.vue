<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header">
      <view class="title">卦象解析</view>
      <view class="subtitle">AI 智能解读 · 理性参考</view>
      <view class="divider"></view>
    </view>

    <!-- 卦名卡片 -->
    <view class="gua-card">
      <view class="gua-label">本卦</view>
      <view class="gua-name">{{ guaName }}</view>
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
import { gua64Map } from "@/utils/gua64";
import { explainLiuyao } from "@/utils/aiExplain";
import { markdownToHtml } from "@/utils/markdown";

const yaos = ref([]);
const fullYaosData = ref([]); // 保存完整的爻信息（包含 type, name, value, isChange）
const guaName = ref("");
const explainText = ref("");
const upperGua = ref({});
const lowerGua = ref({});

// 将 Markdown 文本转换为 HTML
const htmlContent = computed(() => {
  if (!explainText.value) return "";
  return markdownToHtml(explainText.value);
});

// 三爻 → 八卦
const baguaMap = {
  111: { key: "qian", name: "乾" },
  "000": { key: "kun", name: "坤" },
  "001": { key: "zhen", name: "震" },
  "010": { key: "kan", name: "坎" },
  "011": { key: "gen", name: "艮" },
  100: { key: "xun", name: "巽" },
  101: { key: "li", name: "离" },
  110: { key: "dui", name: "兑" },
};

// 根据三爻数组获取八卦
const getGuaByThree = (arr) => {
  const key = arr.join("");
  return baguaMap[key];
};

// 获取完整的64卦名称
const getGua = (arr) => {
  const lower = arr.slice(0, 3);
  const upper = arr.slice(3, 6);

  lowerGua.value = getGuaByThree(lower);
  upperGua.value = getGuaByThree(upper);

  const mapKey = `${upperGua.value.key}_${lowerGua.value.key}`;
  return gua64Map[mapKey] || "未知卦";
};

onLoad((query) => {
  try {
    const matter = decodeURIComponent(query.matter || "");
    const yaoData = JSON.parse(query.yao);

    // 保存完整的爻信息
    fullYaosData.value = yaoData;

    // 提取 value 数组用于计算卦象
    yaos.value = yaoData.map((yao) =>
      typeof yao === "object" ? yao.value : yao
    );
    guaName.value = getGua(yaos.value);

    // 确保上下卦已正确计算
    if (!upperGua.value.name || !lowerGua.value.name) {
      uni.showToast({
        title: "卦象数据错误",
        icon: "none",
      });
      return;
    }
    console.log({
      gua: fullYaosData.value,
      matter: matter,
      upperGua: upperGua.value.name || "",
      lowerGua: lowerGua.value.name || "",
      guaName: guaName.value || "",
    });

    // 调用云函数，传入完整的爻信息和卦象信息（自下而上）
    explainLiuyao(fullYaosData.value, {
      matter: matter,
      upperGua: upperGua.value.name || "",
      lowerGua: lowerGua.value.name || "",
      guaName: guaName.value || "",
    })
      .then((text) => {
        explainText.value = text;
      })
      .catch((err) => {
        console.error("解卦失败", err);

        let errorMsg = "解卦失败，请稍后重试";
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
        explainText.value = "解卦服务暂时不可用，请稍后重试。";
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
/* 卦名卡片 */
.gua-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 28rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .gua-label {
    font-size: 28rpx;
    color: #9d7a5a;
    letter-spacing: 1rpx;
  }

  .gua-name {
    font-size: 36rpx;
    color: #8b4513;
    font-weight: bold;
    letter-spacing: 2rpx;
  }
}

.gua-card::before {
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
