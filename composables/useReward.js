import { ref, onMounted } from 'vue';
import { REWARD_CONFIG } from '@/config/rewardConfig';

export function useReward() {
  const isWaitingShare = ref(false);
  let successCallback = null;
  let rewardAd = null;

  const initAd = () => {
    if (
      REWARD_CONFIG.currentType === 'ad' &&
      typeof wx !== 'undefined' &&
      wx.createRewardedVideoAd
    ) {
      rewardAd = wx.createRewardedVideoAd({ adUnitId: REWARD_CONFIG.adUnitId });
    }
  };

  const runRewardTask = (callback) => {
    successCallback = callback;
    if (REWARD_CONFIG.currentType === 'ad' && rewardAd) {
      rewardAd
        .show()
        .then(() => {
          rewardAd.offClose();
          rewardAd.onClose((res) => {
            if (res && res.isEnded) successCallback();
          });
        })
        .catch(() => {
          isWaitingShare.value = true;
        });
    } else {
      // 分享模式：标记正在任务中
      isWaitingShare.value = true;
    }
  };

  // 【核心】：供页面 onShow 调用，判断用户是否是从分享界面回来的
  const checkRewardStatus = () => {
    if (isWaitingShare.value) {
      isWaitingShare.value = false; // 立即关锁，防止重复触发
      if (successCallback) {
        successCallback();
        return true;
      }
    }
    return false;
  };

  const getShareConfig = () => {
    return REWARD_CONFIG.shareInfo;
  };

  onMounted(() => initAd());

  return {
    runRewardTask,
    checkRewardStatus,
    getShareConfig,
    rewardType: REWARD_CONFIG.currentType,
  };
}
