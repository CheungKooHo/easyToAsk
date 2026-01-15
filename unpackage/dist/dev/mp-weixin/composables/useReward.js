"use strict";
const common_vendor = require("../common/vendor.js");
const config_rewardConfig = require("../config/rewardConfig.js");
function useReward() {
  const isWaitingShare = common_vendor.ref(false);
  let successCallback = null;
  const initAd = () => {
  };
  const runRewardTask = (callback) => {
    successCallback = callback;
    {
      isWaitingShare.value = true;
    }
  };
  const checkRewardStatus = () => {
    if (isWaitingShare.value) {
      isWaitingShare.value = false;
      if (successCallback) {
        successCallback();
        return true;
      }
    }
    return false;
  };
  const getShareConfig = () => {
    return config_rewardConfig.REWARD_CONFIG.shareInfo;
  };
  common_vendor.onMounted(() => initAd());
  return {
    runRewardTask,
    checkRewardStatus,
    getShareConfig,
    rewardType: config_rewardConfig.REWARD_CONFIG.currentType
  };
}
exports.useReward = useReward;
//# sourceMappingURL=../../.sourcemap/mp-weixin/composables/useReward.js.map
