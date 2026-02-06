<template>
  <view class="page">
    <!-- 顶部标题 -->
    <view class="header">
      <view class="title">奇门排盘</view>
      <view class="subtitle">传统文化 · 学习参考</view>
      <view class="divider"></view>
    </view>

    <!-- 顶部信息卡片 -->
    <view class="top-info-card">
      <view class="info-row">
        <view class="info-label">事项</view>
        <view class="info-value">{{ qimenData.matter }}</view>
      </view>
      <view class="info-row">
        <view class="info-label">日期</view>
        <view class="info-value">{{ qimenData.date }}</view>
      </view>
      <view class="info-row">
        <view class="info-label">节气</view>
        <view class="info-value">{{ qimenData.jieqi }}</view>
      </view>
      <view class="info-row">
        <view class="info-label">类型</view>
        <view class="info-value">{{ qimenData.juText }}</view>
      </view>
      <view class="info-row">
        <view class="info-label">四柱</view>
        <view class="fuhao-value">
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">年柱</view>
            <view class="fuhao-cess-value">{{ qimenData.nianzhu }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">月柱</view>
            <view class="fuhao-cess-value">{{ qimenData.yuezhu }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">日柱</view>
            <view class="fuhao-cess-value">{{ qimenData.rizhu }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">时柱</view>
            <view class="fuhao-cess-value">{{ qimenData.shizhu }}</view>
          </view>
        </view>
      </view>
      <view class="info-row">
        <view class="info-label">符号</view>
        <view class="fuhao-value">
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">旬首</view>
            <view class="fuhao-cess-value">{{ qimenData.xunshou }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">值符</view>
            <view class="fuhao-cess-value">{{ qimenData.zhifu }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">值使</view>
            <view class="fuhao-cess-value">{{ qimenData.zhishi }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">马星</view>
            <view class="fuhao-cess-value">{{ qimenData.maxing }}</view>
          </view>
          <view class="fuhao-cell">
            <view class="fuhao-cell-label">空亡</view>
            <view class="fuhao-cess-value">{{ qimenData.kongwang }}</view>
          </view>
        </view>
      </view>
    </view>

    <!-- 奇门盘面 -->
    <view class="qimen-card">
      <view class="table-title">
        <text class="table-icon">☯</text>
        <text>奇门遁甲盘</text>
      </view>

      <!-- 九宫格容器 -->
      <view class="jiugong-container">
        <!-- 九宫格 -->
        <view class="jiugong-grid">
          <view
            v-for="(cell, index) in jiugong"
            :key="index"
            class="jiugong-cell"
            :class="getGongWuXingClass(cell.num)"
            :data-bg-text="cell.bgText"
          >
            <template v-if="index != 4">
              <!-- 神 -->
              <view class="cell-shen">{{ cell.shen || "" }}</view>
              <!-- 天干（带颜色标记） -->
              <view class="cell-gan">{{ cell.tianPan || "" }}</view>
              <!-- 地干 -->
              <view class="cell-digan">{{ cell.diPan || "" }}</view>
              <!-- 九天星 -->
              <view class="cell-xing">{{ cell.xing || "" }}</view>
              <!-- 八门 -->
              <view class="cell-men">{{ cell.men || "" }}</view>
              <!-- 旬空 -->
              <view class="cell-kong" v-if="cell.isKong">⭕️</view>
              <!-- 暗干 -->
              <text
                class="an-gan-tag"
                :class="getAnGanClass(cell.num)"
                v-if="cell.anGan"
              >
                {{ cell.anGan }}
              </text>
            </template>
          </view>
        </view>

        <!-- 宫位外元素 -->
        <view class="outside-elements">
          <!-- 马星 -->
          <view class="outside-item" :style="getMaxingPosition()">
            <text class="outside-value">马</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 颜色说明 -->
    <view class="color-legend-card">
      <view class="legend-title">颜色说明</view>
      <view class="legend-content">
        <view class="legend-item">
          <view class="legend-color ru-mu"></view>
          <text class="legend-text">入墓</text>
        </view>
        <view class="legend-item">
          <view class="legend-color ji-xing"></view>
          <text class="legend-text">击刑</text>
        </view>
        <view class="legend-item">
          <view class="legend-color men-po"></view>
          <text class="legend-text">门迫</text>
        </view>
        <view class="legend-item">
          <view class="legend-color xing-mu"></view>
          <text class="legend-text">刑+墓</text>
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
import { paiPanQimen } from "@/utils/qimen";
import { useReward } from "@/composables/useReward";
const { runRewardTask, checkRewardStatus, getShareConfig, rewardType } =
  useReward();

const qimenData = ref({
  matter: "",
  date: "",
  juText: "",
  jieqi: "",
  xunshou: "",
  zhifu: "",
  zhishi: "",
  maxing: "",
  kongwang: "",
  nianzhu: "",
  yuezhu: "",
  rizhu: "",
  shizhu: "",
});

// 每个宫位包含：神、天干、九天星、八门、地支、宫位，以及状态标记
const jiugong = ref([]);

// 获取马星位置
const getMaxingPosition = () => {
  if (!jiugong.value.length) return;
  // 根据马星所在宫位计算位置
  let maGong = jiugong.value.find((item) => item.isMa);
  let maPosition = {};
  switch (maGong.num) {
    case 2:
      maPosition = { top: 0, right: 0 };
      break;
    case 6:
      maPosition = { bottom: 0, right: 0 };
      break;
    case 8:
      maPosition = { bottom: 0, left: 0 };
      break;
    case 4:
      maPosition = { top: 0, left: 0 };
      break;
    default:
      break;
  }

  return {
    zIndex: 10,
    position: "absolute",
    ...maPosition,
  };
};

/**
 * 暗干定位 根据宫位返回对应的定位 class
 * 4, 9, 2 为顶；8, 1, 6 为底；3 为左；7 为右
 */
const getAnGanClass = (num) => {
  if ([9].includes(num)) return "pos-top";
  if ([1].includes(num)) return "pos-bottom";
  if ([4, 3, 8].includes(num)) return "pos-left";
  if ([2, 7, 6].includes(num)) return "pos-right";
  return "";
};

/**
 * 九宫五行样式 class
 * 4, 9, 2 为顶；8, 1, 6 为底；3 为左；7 为右
 */
const getGongWuXingClass = (num) => {
  if ([3, 4].includes(num)) return "jiugong-cell-wood";
  if ([9].includes(num)) return "jiugong-cell-fire";
  if ([2, 5, 8].includes(num)) return "jiugong-cell-earth";
  if ([6, 7].includes(num)) return "jiugong-cell-metal";
  if ([1].includes(num)) return "jiugong-cell-water";
  return "";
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
    matter: qimenData.value.matter,
    date: qimenData.value.date,
    juText: qimenData.value.juText,
    jiugong: jiugong.value,
  };

  uni.navigateTo({
    url: `/pages/qimen/analysis?data=${encodeURIComponent(
      JSON.stringify(analysisData)
    )}`,
  });
};

onLoad((query) => {
  try {
    const matter = decodeURIComponent(query.matter || "");
    const typeMap = { dao: "阴盘", chai: "拆补", zhi: "置闰" };
    const type = decodeURIComponent(query.type || "");
    const date = decodeURIComponent(query.date || "");
    const time = decodeURIComponent(query.time || "");

    if (!date || !time) {
      uni.showToast({
        title: "数据错误",
        icon: "none",
      });
      return;
    }

    // 进行奇门排盘
    const result = paiPanQimen(date, time, type);

    qimenData.value = {
      matter: matter,
      date:
        date + " " + time + "【" + result.gzDay + "日" + result.gzHour + "时】",
      juText: "【" + typeMap[type] + "】" + result.juText,
      jieqi: result.baseInfo.jieqi,
      xunshou: result.baseInfo.xunshou,
      zhifu: result.baseInfo.zhifu,
      zhishi: result.baseInfo.zhishi,
      maxing: result.baseInfo.maxing,
      kongwang: result.baseInfo.kongwang,
      nianzhu: result.baseInfo.nianzhu,
      yuezhu: result.baseInfo.yuezhu,
      rizhu: result.baseInfo.rizhu,
      shizhu: result.baseInfo.shizhu,
    };

    // 更新九宫格数据
    if (result.jiugong && result.jiugong.length > 0) {
      jiugong.value = result.jiugong;
      getMaxingPosition();
    } else {
      uni.showToast({
        title: "排盘失败，请重试",
        icon: "none",
      });
    }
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
/* 顶部信息卡片 */
.top-info-card {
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

    .info-label {
      font-size: 28rpx;
      color: #9d7a5a;
      letter-spacing: 1rpx;
    }

    .info-value {
      font-size: 24rpx;
      color: #5c3a21;
      font-weight: 600;
    }

    .fuhao-value {
      display: flex;
      .fuhao-cell {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-left: 20rpx;
        .fuhao-cell-label {
          font-size: 28rpx;
          color: #9d7a5a;
          letter-spacing: 1rpx;
          margin-bottom: 10rpx;
        }
        .fuhao-cess-value {
          font-size: 24rpx;
          color: #5c3a21;
          font-weight: 600;
        }
      }
    }
  }
}

.top-info-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(180deg, #d4a574, #c19a6b);
}

/* 奇门盘面卡片 */
.qimen-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 32rpx 24rpx;
  margin-bottom: 30rpx;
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

    .table-icon {
      font-size: 32rpx;
    }
  }
  /* 九宫格容器 */
  .jiugong-container {
    position: relative;
    width: 100%;
    /* 九宫格 */
    .jiugong-grid {
      margin: 44rpx;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      // grid-template-rows: repeat(3, 1fr);
      gap: 8rpx;
      position: relative;
      .jiugong-cell-wood {
        background-color: #52c41a70;
      }
      .jiugong-cell-fire {
        background-color: #ff4d4f70;
      }
      .jiugong-cell-earth {
        background-color: #87724770;
      }
      .jiugong-cell-metal {
        background-color: #df960d70;
      }
      .jiugong-cell-water {
        background-color: #1890ff70;
      }
      .jiugong-cell {
        aspect-ratio: 1 / 1;
        // background: #faf8f3;
        border: 2rpx solid rgba(212, 165, 116, 0.3);
        border-radius: 8rpx;
        position: relative;
        font-size: 24rpx;
        color: #8b4513;
        font-weight: 600;
        .cell-shen {
          position: absolute;
          top: 8rpx;
          left: 8rpx;
        }

        .cell-gan {
          position: absolute;
          bottom: 50%;
          transform: translateY(50%);
          left: 8rpx;
        }

        .cell-digan {
          position: absolute;
          bottom: 8rpx;
          left: 8rpx;
        }

        .cell-kong {
          position: absolute;
          top: 8rpx;
          right: 8rpx;
        }

        .cell-xing {
          position: absolute;
          bottom: 50%;
          transform: translateY(50%);
          right: 8rpx;
        }

        .cell-men {
          position: absolute;
          bottom: 8rpx;
          right: 8rpx;
        }

        /* 暗干通用样式 */
        .an-gan-tag {
          position: absolute;
          font-size: 28rpx;
          color: #333;
          font-weight: bold;
          pointer-events: none; /* 防止遮挡点击事件 */
        }
        /* --- 根据宫位方位进行偏移 --- */

        /* 4(巽), 9(离), 2(坤) 宫：定位在格子正上方 */
        .pos-top {
          top: -44rpx;
          left: 50%;
          transform: translateX(-50%);
        }

        /* 8(艮), 1(坎), 6(乾) 宫：定位在格子正下方 */
        .pos-bottom {
          bottom: -44rpx;
          left: 50%;
          transform: translateX(-50%);
        }

        /* 3(震) 宫：定位在格子左侧 */
        .pos-left {
          left: -44rpx;
          top: 50%;
          transform: translateY(-50%);
        }

        /* 7(兑) 宫：定位在格子右侧 */
        .pos-right {
          right: -44rpx;
          top: 50%;
          transform: translateY(-50%);
        }

        /* 5(中) 宫：通常不显示外干，或根据流派显示在内部 */
      }

      .jiugong-cell::after {
        content: attr(data-bg-text); /* 设置显示内容 */
        position: absolute; /* 绝对定位 */
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        opacity: 0.3; /* 降低透明度，使其看起来像背景 */
        font-size: 32rpx; /* 可以把背景字号调大一点 */
        z-index: 0; /* 确保它在文字最底层 */
        pointer-events: none; /* 确保背景文字不干扰点击 */
      }
    }

    /* 宫位外元素 */
    .outside-elements {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;

      .outside-item {
        position: absolute;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 4rpx;
        padding: 4rpx;
        border: 1rpx solid rgba(255, 77, 79, 0.3);

        .outside-value {
          font-size: 18rpx;
          font-weight: 600;
          line-height: 1;
        }
      }
    }

    /* 颜色标记 */
    .cell-gan.ru-mu {
      color: #ff7a45; /* 入墓 - 橙色 */
    }

    .cell-gan.ji-xing {
      color: #ff4d4f; /* 击刑 - 红色 */
    }

    .cell-gan.men-po {
      color: #1890ff; /* 门迫 - 蓝色 */
    }

    .cell-gan.xing-mu {
      color: #9254de; /* 刑+墓 - 紫色 */
    }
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

/* 颜色说明卡片 */
.color-legend-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 24rpx 28rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(139, 69, 19, 0.08);
  border: 2rpx solid rgba(212, 165, 116, 0.2);

  .legend-title {
    font-size: 26rpx;
    color: #8b4513;
    font-weight: 600;
    margin-bottom: 16rpx;
  }

  .legend-content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8rpx;

      .legend-color {
        width: 32rpx;
        height: 32rpx;
        border-radius: 4rpx;
        border: 1rpx solid rgba(0, 0, 0, 0.1);
      }

      .legend-color.ru-mu {
        background: #ff7a45;
      }

      .legend-color.ji-xing {
        background: #ff4d4f;
      }

      .legend-color.men-po {
        background: #1890ff;
      }

      .legend-color.xing-mu {
        background: #9254de;
      }

      .legend-text {
        font-size: 24rpx;
        color: #5c3a21;
      }
    }
  }

  .legend-tip {
    font-size: 22rpx;
    color: #b8a082;
    text-align: center;
    margin-top: 8rpx;
  }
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

    .tip-icon {
      font-size: 28rpx;
    }

    .tip-text {
      font-size: 24rpx;
      color: #9d7a5a;
      letter-spacing: 1rpx;
    }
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
    .btn-text {
      font-size: 32rpx;
    }

    .btn-icon {
      font-size: 40rpx;
      font-weight: 300;
    }
  }

  .analysis-btn:active {
    transform: scale(0.98);
    box-shadow: 0 2rpx 8rpx rgba(212, 165, 116, 0.4);
  }
}
</style>
