<template>
  <view class="page">
    <!-- 顶部标题 -->
    <view class="header">
      <view class="title">排盘结果</view>
      <view class="subtitle">传统文化 · 学习参考</view>
      <view class="divider"></view>
    </view>

    <!-- 基本信息 -->
    <view class="info-card">
      <view class="info-row">
        <view class="info-label">阳历</view>
        <view class="info-value"
          >{{ baziData.birthDate }} {{ baziData.birthTime }}</view
        >
      </view>
      <view class="info-row">
        <view class="info-label">性别</view>
        <view class="info-value">{{
          baziData.gender === "male" ? "乾造" : "坤造"
        }}</view>
      </view>
      <view class="info-row">
        <view class="info-label">出生地</view>
        <view class="info-value">{{ baziData.birthPlace }}</view>
      </view>
    </view>

    <!-- 八字排盘表格 -->
    <view class="bazi-table-card">
      <view class="table-title">
        <text class="table-icon">📋</text>
        <text>八字排盘</text>
      </view>

      <view class="table-container">
        <!-- 表头 -->
        <view class="table-header">
          <view class="header-cell date-cell">日期</view>
          <view class="header-cell">年柱</view>
          <view class="header-cell">月柱</view>
          <view class="header-cell">日柱</view>
          <view class="header-cell">时柱</view>
        </view>

        <!-- 主星 -->
        <view class="table-row">
          <view class="row-label">主星</view>
          <view class="row-cell">{{ baziData.year.shiShen }}</view>
          <view class="row-cell">{{ baziData.month.shiShen }}</view>
          <view class="row-cell">{{ baziData.day.shiShen }}</view>
          <view class="row-cell">{{ baziData.hour.shiShen }}</view>
        </view>

        <!-- 天干 -->
        <view class="table-row">
          <view class="row-label">天干</view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.year.wuxingGan)}`,
              ]"
              >{{ baziData.year.gan }}</text
            >
          </view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.month.wuxingGan)}`,
              ]"
              >{{ baziData.month.gan }}</text
            >
          </view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.day.wuxingGan)}`,
              ]"
              >{{ baziData.day.gan }}</text
            >
          </view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.hour.wuxingGan)}`,
              ]"
              >{{ baziData.hour.gan }}</text
            >
          </view>
        </view>

        <!-- 地支 -->
        <view class="table-row">
          <view class="row-label">地支</view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.year.wuxingZhi)}`,
              ]"
              >{{ baziData.year.zhi }}</text
            >
          </view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.month.wuxingZhi)}`,
              ]"
              >{{ baziData.month.zhi }}</text
            >
          </view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.day.wuxingZhi)}`,
              ]"
              >{{ baziData.day.zhi }}</text
            >
          </view>
          <view class="row-cell">
            <text
              :class="[
                'era-text',
                `era-${getWuxingPinyin(baziData.hour.wuxingZhi)}`,
              ]"
              >{{ baziData.hour.zhi }}</text
            >
          </view>
        </view>

        <!-- 藏干 -->
        <view class="table-row">
          <view class="row-label">藏干</view>
          <view class="row-cell">
            <view
              v-for="item in baziData.year.cangGan"
              :key="item"
              :class="['era-text', `era-${getWuxingPinyin(item.wuxing)}`]"
              style="font-size: 24rpx"
              >{{ item.value }}</view
            >
          </view>
          <view class="row-cell">
            <view
              v-for="item in baziData.month.cangGan"
              :key="item"
              :class="['era-text', `era-${getWuxingPinyin(item.wuxing)}`]"
              style="font-size: 24rpx"
              >{{ item.value }}</view
            >
          </view>
          <view class="row-cell">
            <view
              v-for="item in baziData.day.cangGan"
              :key="item"
              :class="['era-text', `era-${getWuxingPinyin(item.wuxing)}`]"
              style="font-size: 24rpx"
              >{{ item.value }}</view
            >
          </view>
          <view class="row-cell">
            <view
              v-for="item in baziData.hour.cangGan"
              :key="item"
              :class="['era-text', `era-${getWuxingPinyin(item.wuxing)}`]"
              style="font-size: 24rpx"
              >{{ item.value }}</view
            >
          </view>
        </view>

        <!-- 副星 -->
        <view class="table-row">
          <view class="row-label">副星</view>
          <view class="row-cell">
            <view
              v-for="item in formatFuXing(
                baziData.year.cangGan,
                baziData.dayGan
              )"
              :key="item"
              >{{ item }}</view
            >
          </view>
          <view class="row-cell">
            <view
              v-for="item in formatFuXing(
                baziData.month.cangGan,
                baziData.dayGan
              )"
              :key="item"
              >{{ item }}</view
            >
          </view>
          <view class="row-cell">
            <view
              v-for="item in formatFuXing(
                baziData.day.cangGan,
                baziData.dayGan
              )"
              :key="item"
              >{{ item }}</view
            >
          </view>
          <view class="row-cell">
            <view
              v-for="item in formatFuXing(
                baziData.hour.cangGan,
                baziData.dayGan
              )"
              :key="item"
              >{{ item }}</view
            >
          </view>
        </view>

        <!-- 星运 -->
        <view class="table-row">
          <view class="row-label">星运</view>
          <view class="row-cell">{{ baziData.year.xingYun }}</view>
          <view class="row-cell">{{ baziData.month.xingYun }}</view>
          <view class="row-cell">{{ baziData.day.xingYun }}</view>
          <view class="row-cell">{{ baziData.hour.xingYun }}</view>
        </view>

        <!-- 自坐 -->
        <view class="table-row">
          <view class="row-label">自坐</view>
          <view class="row-cell">{{ baziData.year.ziZuo }}</view>
          <view class="row-cell">{{ baziData.month.ziZuo }}</view>
          <view class="row-cell">{{ baziData.day.ziZuo }}</view>
          <view class="row-cell">{{ baziData.hour.ziZuo }}</view>
        </view>

        <!-- 空亡 -->
        <view class="table-row">
          <view class="row-label">空亡</view>
          <view class="row-cell">{{ baziData.year.kongWang || "-" }}</view>
          <view class="row-cell">{{ baziData.month.kongWang || "-" }}</view>
          <view class="row-cell">{{ baziData.day.kongWang || "-" }}</view>
          <view class="row-cell">{{ baziData.hour.kongWang || "-" }}</view>
        </view>

        <!-- 纳音 -->
        <view class="table-row">
          <view class="row-label">纳音</view>
          <view class="row-cell">{{ baziData.year.naYin }}</view>
          <view class="row-cell">{{ baziData.month.naYin }}</view>
          <view class="row-cell">{{ baziData.day.naYin }}</view>
          <view class="row-cell">{{ baziData.hour.naYin }}</view>
        </view>

        <!-- 神煞 -->
        <view class="table-row">
          <view class="row-label">神煞</view>
          <view class="row-cell">
            <view v-for="item in baziData.year.shenSha" :key="item">{{
              item
            }}</view>
          </view>
          <view class="row-cell">
            <view v-for="item in baziData.month.shenSha" :key="item">{{
              item
            }}</view>
          </view>
          <view class="row-cell">
            <view v-for="item in baziData.day.shenSha" :key="item">{{
              item
            }}</view>
          </view>
          <view class="row-cell">
            <view v-for="item in baziData.hour.shenSha" :key="item">{{
              item
            }}</view>
          </view>
        </view>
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
import { ref } from "vue";
import { getShiShen, paiPan } from "@/utils/bazi";
import { useReward } from "@/composables/useReward";
const { runRewardTask, checkRewardStatus, getShareConfig, rewardType } =
  useReward();

const baziData = ref({
  year: {},
  month: {},
  day: {},
  hour: {},
  gender: "",
  birthPlace: "",
  birthDate: "",
  birthTime: "",
  dayGan: "",
  dayZhi: "",
});

// 五行转拼音映射
const wuxingToPinyin = {
  木: "mu",
  火: "huo",
  土: "tu",
  金: "jin",
  水: "shui",
};

const getWuxingPinyin = (wuxing) => {
  return wuxingToPinyin[wuxing] || "";
};

const formatFuXing = (cangGan, dayGan) => {
  if (!cangGan || cangGan.length === 0) return "-";
  return cangGan.map((g) => getShiShen(dayGan, g.value));
};

// 配合原生分享钩子
onShareAppMessage((res) => {
  return getShareConfig();
});

const goAnalysis = () => {
  runRewardTask(toAnalysis);
};

const toAnalysis = () => {
  // 准备传递给分析页面的数据
  const analysisData = {
    year: `${baziData.value.year.gan}${baziData.value.year.zhi}`,
    month: `${baziData.value.month.gan}${baziData.value.month.zhi}`,
    day: `${baziData.value.day.gan}${baziData.value.day.zhi}`,
    hour: `${baziData.value.hour.gan}${baziData.value.hour.zhi}`,
    wuxing: getWuxingDistribution(),
    gender: baziData.value.gender,
    birthPlace: baziData.value.birthPlace,
    birthDate: baziData.value.birthDate,
    birthTime: baziData.value.birthTime,
  };

  uni.navigateTo({
    url: `/pages/bazi/analysis?data=${encodeURIComponent(
      JSON.stringify(analysisData)
    )}`,
  });
};

const getWuxingDistribution = () => {
  const wuxing = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const ganWuxing = {
    甲: "木",
    乙: "木",
    丙: "火",
    丁: "火",
    戊: "土",
    己: "土",
    庚: "金",
    辛: "金",
    壬: "水",
    癸: "水",
  };
  const zhiWuxing = {
    子: "水",
    丑: "土",
    寅: "木",
    卯: "木",
    辰: "土",
    巳: "火",
    午: "火",
    未: "土",
    申: "金",
    酉: "金",
    戌: "土",
    亥: "水",
  };

  [
    baziData.value.year.gan,
    baziData.value.month.gan,
    baziData.value.day.gan,
    baziData.value.hour.gan,
  ].forEach((gan) => {
    const wx = ganWuxing[gan];
    if (wx) wuxing[wx]++;
  });

  [
    baziData.value.year.zhi,
    baziData.value.month.zhi,
    baziData.value.day.zhi,
    baziData.value.hour.zhi,
  ].forEach((zhi) => {
    const wx = zhiWuxing[zhi];
    if (wx) wuxing[wx]++;
  });

  return wuxing;
};

onLoad((query) => {
  try {
    const birthDate = decodeURIComponent(query.birthDate || "");
    const birthTime = decodeURIComponent(query.birthTime || "");
    const gender = decodeURIComponent(query.gender || "");
    const birthPlace = decodeURIComponent(query.birthPlace || "");

    if (!birthDate || !birthTime || !gender || !birthPlace) {
      uni.showToast({
        title: "数据错误",
        icon: "none",
      });
      return;
    }

    // 进行扩展八字排盘
    const result = paiPan(birthDate, birthTime, gender, birthPlace);
    baziData.value = result;
  } catch (error) {
    console.error("排盘失败", error);
    uni.showToast({
      title: "排盘失败，请重试",
      icon: "none",
    });
  }
});

onShow(() => {
  checkRewardStatus();
});
</script>

<style lang="scss" scoped>
/* 基本信息卡片 */
.info-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 28rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;

  .info-row {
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
    font-size: 28rpx;
    color: #5c3a21;
    font-weight: 600;
  }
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

/* 八字排盘表格卡片 */
.bazi-table-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 24rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);
  position: relative;
  overflow: hidden;

  .table-title {
    display: flex;
    align-items: center;
    gap: 12rpx;
    margin-bottom: 24rpx;
    font-size: 30rpx;
    color: #8b4513;
    font-weight: 600;
  }

  .table-icon {
    font-size: 32rpx;
  }

  .table-container {
    overflow-x: auto;
  }

  .table-header {
    display: flex;
    border-bottom: 2rpx solid rgba(212, 165, 116, 0.3);
    padding-bottom: 12rpx;
    margin-bottom: 12rpx;
  }

  .header-cell {
    flex: 1;
    text-align: center;
    font-size: 26rpx;
    color: #8b4513;
    font-weight: 600;
    min-width: 120rpx;
  }

  .date-cell {
    flex: 0.8;
    text-align: left;
    min-width: 100rpx;
  }

  .table-row {
    display: flex;
    padding: 16rpx 0;
    border-bottom: 1rpx solid rgba(212, 165, 116, 0.1);
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .row-label {
    flex: 0.8;
    font-size: 24rpx;
    color: #9d7a5a;
    font-weight: 600;
    min-width: 100rpx;
    text-align: left;
  }

  .row-cell {
    flex: 1;
    font-size: 24rpx;
    color: #5c3a21;
    text-align: center;
    min-width: 120rpx;
    word-break: break-all;
    line-height: 1.6;
  }

  /* 天干地支样式 */
  .era-text {
    font-size: 28rpx;
    font-weight: 600;
    padding: 4rpx 8rpx;
    border-radius: 4rpx;
  }

  .era-mu {
    color: #52c41a;
    // background: rgba(82, 196, 26, 0.1);
  }

  .era-huo {
    color: #ff4d4f;
    // background: #ff4d4f10;
  }

  .era-tu {
    color: #877247;
    // background: #87724710;
  }

  .era-jin {
    color: #df960d;
    // background: #df960d10;
  }

  .era-shui {
    color: #1890ff;
    // background: #1890ff10;
  }
}

.bazi-table-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(180deg, #d4a574, #c19a6b);
}

/* 解析按钮区域 */
.btn-area {
  margin-bottom: 40rpx;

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
}
</style>
