"use strict";
const common_vendor = require("../common/vendor.js");
const explainLiuyao = async (gua, guaInfo = {}) => {
  try {
    const res = await common_vendor.tr.callFunction({
      name: "aiExplain",
      data: {
        type: "liuyao",
        data: {
          gua,
          matter: guaInfo.matter || "",
          upperGua: guaInfo.upperGua || "",
          lowerGua: guaInfo.lowerGua || "",
          guaName: guaInfo.guaName || ""
        }
      },
      timeout: 6e4
      // 设置超时时间为 60 秒（AI 响应可能需要较长时间）
    });
    if (res.result) {
      if (res.result.success === true && res.result.text) {
        return res.result.text;
      } else if (res.result.success === false) {
        const errorMsg = res.result.text || res.result.error || "云函数执行失败";
        throw new Error(errorMsg);
      } else if (res.result.error) {
        throw new Error(res.result.error);
      } else {
        throw new Error("云函数返回数据格式错误");
      }
    } else {
      throw new Error("云函数返回数据为空");
    }
  } catch (error) {
    common_vendor.index.__f__("error", "at utils/aiExplain.js:54", "云函数调用失败", error);
    if (error.message && (error.message.includes("timeout") || error.message.includes("超时") || error.message.includes("TIMEOUT"))) {
      throw new Error(
        "解卦请求超时，AI 响应时间较长，请稍后重试。如果问题持续，请检查网络连接。"
      );
    }
    if (error.message && error.message.includes("未关联服务空间")) {
      throw new Error("请先在 HBuilderX 中关联 uniCloud 服务空间");
    }
    if (error.message && (error.message.includes("OPENAI_KEY") || error.message.includes("API Key"))) {
      throw new Error(
        "请在云函数环境变量中配置 OPENAI_KEY。详细步骤请查看配置文档。"
      );
    }
    throw error;
  }
};
const explainBazi = async (baziData) => {
  try {
    const res = await common_vendor.tr.callFunction({
      name: "aiExplain",
      data: {
        type: "bazi",
        data: baziData
      },
      timeout: 6e4
      // 设置超时时间为 60 秒（AI 响应可能需要较长时间）
    });
    if (res.result) {
      if (res.result.success === true && res.result.text) {
        return res.result.text;
      } else if (res.result.success === false) {
        const errorMsg = res.result.text || res.result.error || "云函数执行失败";
        throw new Error(errorMsg);
      } else if (res.result.error) {
        throw new Error(res.result.error);
      } else {
        throw new Error("云函数返回数据格式错误");
      }
    } else {
      throw new Error("云函数返回数据为空");
    }
  } catch (error) {
    common_vendor.index.__f__("error", "at utils/aiExplain.js:128", "云函数调用失败", error);
    if (error.message && (error.message.includes("timeout") || error.message.includes("超时") || error.message.includes("TIMEOUT"))) {
      throw new Error(
        "解析请求超时，AI 响应时间较长，请稍后重试。如果问题持续，请检查网络连接。"
      );
    }
    if (error.message && error.message.includes("未关联服务空间")) {
      throw new Error("请先在 HBuilderX 中关联 uniCloud 服务空间");
    }
    if (error.message && (error.message.includes("OPENAI_KEY") || error.message.includes("API Key"))) {
      throw new Error(
        "请在云函数环境变量中配置 OPENAI_KEY。详细步骤请查看配置文档。"
      );
    }
    throw error;
  }
};
const explainQimen = async (qimenData) => {
  try {
    const res = await common_vendor.tr.callFunction({
      name: "aiExplain",
      data: {
        type: "qimen",
        data: qimenData
      },
      timeout: 6e4
    });
    if (res.result) {
      if (res.result.success === true && res.result.text) {
        return res.result.text;
      } else if (res.result.success === false) {
        const errorMsg = res.result.text || res.result.error || "云函数执行失败";
        throw new Error(errorMsg);
      } else if (res.result.error) {
        throw new Error(res.result.error);
      } else {
        throw new Error("云函数返回数据格式错误");
      }
    } else {
      throw new Error("云函数返回数据为空");
    }
  } catch (error) {
    common_vendor.index.__f__("error", "at utils/aiExplain.js:199", "云函数调用失败", error);
    if (error.message && (error.message.includes("timeout") || error.message.includes("超时") || error.message.includes("TIMEOUT"))) {
      throw new Error(
        "解析请求超时，AI 响应时间较长，请稍后重试。如果问题持续，请检查网络连接。"
      );
    }
    if (error.message && error.message.includes("未关联服务空间")) {
      throw new Error("请先在 HBuilderX 中关联 uniCloud 服务空间");
    }
    if (error.message && (error.message.includes("OPENAI_KEY") || error.message.includes("API Key"))) {
      throw new Error(
        "请在云函数环境变量中配置 OPENAI_KEY。详细步骤请查看配置文档。"
      );
    }
    throw error;
  }
};
exports.explainBazi = explainBazi;
exports.explainLiuyao = explainLiuyao;
exports.explainQimen = explainQimen;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/aiExplain.js.map
