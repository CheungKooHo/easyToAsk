/**
 * AI 解卦工具函数
 * 通过 uniCloud 云函数调用 OpenAI API
 */

/**
 * 六爻解卦
 * @param {Array<Object>} gua - 卦象数组（自下而上，6个对象，每个对象包含 type, name, value, isChange）
 *   type: 'laoyang' | 'shaoyang' | 'shaoyin' | 'laoyin'
 *   name: '老阳' | '少阳' | '少阴' | '老阴'
 *   value: 1 | 0 (1为阳爻，0为阴爻)
 *   isChange: true | false (是否为动爻)
 * @param {Object} guaInfo - 卦象信息
 *   @param {string} guaInfo.upperGua - 上卦名称（如：乾、坤等）
 *   @param {string} guaInfo.lowerGua - 下卦名称（如：乾、坤等）
 *   @param {string} guaInfo.guaName - 本卦名称（如：乾为天、坤为地等）
 * @returns {Promise<string>} 解卦文本
 */
export const explainLiuyao = async (gua, guaInfo = {}) => {
  try {
    const res = await uniCloud.callFunction({
      name: 'aiExplain',
      data: {
        type: 'liuyao',
        data: {
          gua: gua,
          matter: guaInfo.matter || '',
          upperGua: guaInfo.upperGua || '',
          lowerGua: guaInfo.lowerGua || '',
          guaName: guaInfo.guaName || '',
        },
      },
      timeout: 60000, // 设置超时时间为 60 秒（AI 响应可能需要较长时间）
    });

    // 处理云函数返回的数据格式
    if (res.result) {
      if (res.result.success === true && res.result.text) {
        return res.result.text;
      } else if (res.result.success === false) {
        // 如果云函数返回了错误信息，优先使用云函数的错误提示
        const errorMsg =
          res.result.text || res.result.error || '云函数执行失败';
        throw new Error(errorMsg);
      } else if (res.result.error) {
        throw new Error(res.result.error);
      } else {
        throw new Error('云函数返回数据格式错误');
      }
    } else {
      throw new Error('云函数返回数据为空');
    }
  } catch (error) {
    console.error('云函数调用失败', error);

    // 处理超时错误
    if (
      error.message &&
      (error.message.includes('timeout') ||
        error.message.includes('超时') ||
        error.message.includes('TIMEOUT'))
    ) {
      throw new Error(
        '解卦请求超时，AI 响应时间较长，请稍后重试。如果问题持续，请检查网络连接。'
      );
    }

    // 处理未关联服务空间的错误
    if (error.message && error.message.includes('未关联服务空间')) {
      throw new Error('请先在 HBuilderX 中关联 uniCloud 服务空间');
    }

    // 处理 API Key 配置错误
    if (
      error.message &&
      (error.message.includes('OPENAI_KEY') ||
        error.message.includes('API Key'))
    ) {
      throw new Error(
        '请在云函数环境变量中配置 OPENAI_KEY。详细步骤请查看配置文档。'
      );
    }

    // 处理其他错误
    throw error;
  }
};

/**
 * 八字解析
 * @param {Object} baziData - 八字数据
 * @param {string} baziData.year - 年
 * @param {string} baziData.month - 月
 * @param {string} baziData.day - 日
 * @param {string} baziData.hour - 时
 * @param {Object} baziData.wuxing - 五行分布
 * @returns {Promise<string>} 解析文本
 */
export const explainBazi = async (baziData) => {
  try {
    const res = await uniCloud.callFunction({
      name: 'aiExplain',
      data: {
        type: 'bazi',
        data: baziData,
      },
      timeout: 60000, // 设置超时时间为 60 秒（AI 响应可能需要较长时间）
    });

    // 处理云函数返回的数据格式
    if (res.result) {
      if (res.result.success === true && res.result.text) {
        return res.result.text;
      } else if (res.result.success === false) {
        // 如果云函数返回了错误信息，优先使用云函数的错误提示
        const errorMsg =
          res.result.text || res.result.error || '云函数执行失败';
        throw new Error(errorMsg);
      } else if (res.result.error) {
        throw new Error(res.result.error);
      } else {
        throw new Error('云函数返回数据格式错误');
      }
    } else {
      throw new Error('云函数返回数据为空');
    }
  } catch (error) {
    console.error('云函数调用失败', error);

    // 处理超时错误
    if (
      error.message &&
      (error.message.includes('timeout') ||
        error.message.includes('超时') ||
        error.message.includes('TIMEOUT'))
    ) {
      throw new Error(
        '解析请求超时，AI 响应时间较长，请稍后重试。如果问题持续，请检查网络连接。'
      );
    }

    // 处理未关联服务空间的错误
    if (error.message && error.message.includes('未关联服务空间')) {
      throw new Error('请先在 HBuilderX 中关联 uniCloud 服务空间');
    }

    // 处理 API Key 配置错误
    if (
      error.message &&
      (error.message.includes('OPENAI_KEY') ||
        error.message.includes('API Key'))
    ) {
      throw new Error(
        '请在云函数环境变量中配置 OPENAI_KEY。详细步骤请查看配置文档。'
      );
    }

    // 处理其他错误
    throw error;
  }
};

/**
 * 奇门遁甲解析
 * @param {Object} qimenData - 奇门数据
 * @param {string} qimenData.date - 日期
 * @param {string} qimenData.time - 时间
 * @param {string} qimenData.ju - 局数
 * @param {Array} qimenData.jiugong - 九宫格数据
 * @returns {Promise<string>} 解析文本
 */
export const explainQimen = async (qimenData) => {
  try {
    const res = await uniCloud.callFunction({
      name: 'aiExplain',
      data: {
        type: 'qimen',
        data: qimenData,
      },
      timeout: 60000,
    });

    if (res.result) {
      if (res.result.success === true && res.result.text) {
        return res.result.text;
      } else if (res.result.success === false) {
        const errorMsg =
          res.result.text || res.result.error || '云函数执行失败';
        throw new Error(errorMsg);
      } else if (res.result.error) {
        throw new Error(res.result.error);
      } else {
        throw new Error('云函数返回数据格式错误');
      }
    } else {
      throw new Error('云函数返回数据为空');
    }
  } catch (error) {
    console.error('云函数调用失败', error);

    if (
      error.message &&
      (error.message.includes('timeout') ||
        error.message.includes('超时') ||
        error.message.includes('TIMEOUT'))
    ) {
      throw new Error(
        '解析请求超时，AI 响应时间较长，请稍后重试。如果问题持续，请检查网络连接。'
      );
    }

    if (error.message && error.message.includes('未关联服务空间')) {
      throw new Error('请先在 HBuilderX 中关联 uniCloud 服务空间');
    }

    if (
      error.message &&
      (error.message.includes('OPENAI_KEY') ||
        error.message.includes('API Key'))
    ) {
      throw new Error(
        '请在云函数环境变量中配置 OPENAI_KEY。详细步骤请查看配置文档。'
      );
    }

    throw error;
  }
};
