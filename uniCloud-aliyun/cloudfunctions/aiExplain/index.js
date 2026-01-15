const OpenAI = require('openai');
const { buildLiuyaoPrompt } = require('./prompt/liuyao');
const { buildBaziPrompt } = require('./prompt/bazi');
const { buildQimenPrompt } = require('./prompt/qimen');
const { safeFilter } = require('./filter');
const config = require('./config');

// 获取 API Keys
const deepseekKey = config.DEEPSEEK_KEY;
const openaiKey = config.OPENAI_KEY;
const defaultModel = config.defaultModel || 'deepseek';

// 创建 DeepSeek 客户端
const deepseekClient = deepseekKey
  ? new OpenAI({
      apiKey: deepseekKey,
      baseURL: 'https://api.deepseek.com',
      timeout: 90000,
      maxRetries: 2,
    })
  : null;

// 创建 OpenAI 客户端
const openaiClient = openaiKey
  ? new OpenAI({
      apiKey: openaiKey,
      timeout: 90000,
      maxRetries: 2,
    })
  : null;

// 检查至少有一个 API Key 配置
if (!deepseekKey && !openaiKey) {
  console.error('错误：未配置任何 AI API Key');
  console.error('请至少配置 DEEPSEEK_KEY 或 OPENAI_KEY');
}

exports.main = async (event) => {
  try {
    // 检查至少有一个 API Key 配置
    if (!deepseekKey && !openaiKey) {
      return {
        success: false,
        error: 'API Key 未配置',
        text: '请至少配置 DEEPSEEK_KEY 或 OPENAI_KEY。详细步骤请查看配置文档。',
      };
    }

    const { type, data, model } = event;

    // 确定使用的模型（优先级：event.model > config.defaultModel > 'deepseek'）
    const useModel = model || defaultModel;
    let client, modelName;

    if (useModel === 'deepseek' || useModel === 'deepseek-chat') {
      if (!deepseekClient) {
        return {
          success: false,
          error: 'DeepSeek 未配置',
          text: 'DeepSeek API Key 未配置，请配置 DEEPSEEK_KEY 或使用 openai 模型。',
        };
      }
      client = deepseekClient;
      modelName = 'deepseek-chat';
    } else if (useModel === 'openai' || useModel === 'gpt-4o-mini') {
      if (!openaiClient) {
        return {
          success: false,
          error: 'OpenAI 未配置',
          text: 'OpenAI API Key 未配置，请配置 OPENAI_KEY 或使用 deepseek 模型。',
        };
      }
      client = openaiClient;
      modelName = 'gpt-4o-mini';
    } else {
      // 默认尝试使用 DeepSeek，如果不可用则使用 OpenAI
      if (deepseekClient) {
        client = deepseekClient;
        modelName = 'deepseek-chat';
      } else if (openaiClient) {
        client = openaiClient;
        modelName = 'gpt-4o-mini';
      } else {
        return {
          success: false,
          error: '无可用模型',
          text: '没有可用的 AI 模型，请至少配置一个 API Key。',
        };
      }
    }

    let prompt = '';
    console.log(JSON.stringify(data));
    if (type === 'liuyao') {
      prompt = buildLiuyaoPrompt(data);
    } else if (type === 'bazi') {
      prompt = buildBaziPrompt(data);
    } else if (type === 'qimen') {
      prompt = buildQimenPrompt(data);
    } else {
      return { error: '未知解析类型' };
    }

    console.log(`开始调用 ${useModel} API，模型: ${modelName}`);
    console.log('Prompt 内容:', prompt);
    console.log('Prompt 长度:', prompt.length);

    // 调用 AI API
    const completion = await client.chat.completions.create({
      model: modelName,
      messages: [
        {
          role: 'system',
          content:
            '你是一位理性、克制的传统文化顾问，只提供参考性分析，不做任何绝对判断。',
        },
        {
          role: 'user',
          content:
            prompt +
            '\n\n请使用中文回答。请使用markdown格式回答。禁止使用 + - 等符号。禁止使用 html 标签。',
        },
      ],
      temperature: 0.7,
      max_tokens: 1000, // 限制最大 token 数，加快响应速度
    });

    console.log(`${useModel} API 调用成功`);

    const rawText = completion.choices[0].message.content;
    const safeText = safeFilter(rawText);

    return {
      success: true,
      text: safeText,
    };
  } catch (e) {
    console.error('云函数执行错误:', e);
    console.error('错误类型:', e.constructor.name);
    console.error('错误代码:', e.code);
    console.error('错误消息:', e.message);

    // 处理超时错误
    if (
      e.message &&
      (e.message.includes('超时') ||
        e.message.includes('timeout') ||
        e.message.includes('TIMEOUT') ||
        e.code === 'ETIMEDOUT')
    ) {
      return {
        success: false,
        error: 'API 调用超时',
        text: 'AI 响应超时（已等待 90 秒），可能是网络问题或 API 服务繁忙，请稍后重试。',
      };
    }

    // 处理 API Key 相关的错误
    if (
      e.message &&
      (e.message.includes('OPENAI_API_KEY') ||
        e.message.includes('API key') ||
        e.message.includes('authentication') ||
        e.status === 401)
    ) {
      return {
        success: false,
        error: 'API Key 配置错误',
        text: 'API Key 未正确配置或无效。请检查配置文件中的 API Key。',
      };
    }

    // 处理网络错误
    if (
      e.code === 'ECONNRESET' ||
      e.code === 'ETIMEDOUT' ||
      e.code === 'ENOTFOUND' ||
      e.message.includes('network') ||
      e.message.includes('ECONNREFUSED')
    ) {
      return {
        success: false,
        error: '网络错误',
        text: '网络连接失败，请检查网络后重试。错误代码: ' + (e.code || '未知'),
      };
    }

    // 处理 API 错误
    if (e.status || e.response) {
      const status = e.status || (e.response && e.response.status);
      const statusText = e.statusText || (e.response && e.response.statusText);
      return {
        success: false,
        error: 'AI API 错误',
        text: `API 调用失败 (状态码: ${status} ${statusText})。请检查 API Key 和网络连接。`,
      };
    }

    // 处理其他错误
    return {
      success: false,
      error: e.message || '未知错误',
      text: `当前解析未完成: ${e.message || '未知错误'}。请稍后再试。`,
    };
  }
};
