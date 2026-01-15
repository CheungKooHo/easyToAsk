# AI 模型配置说明

## 支持的模型

本云函数现在支持两种 AI 模型：

1. **DeepSeek**（默认）- 国内访问速度快，性价比高
2. **OpenAI** - 国际主流 AI 服务

## 配置步骤

### 1. 获取 DeepSeek API Key（推荐）

1. 访问 DeepSeek 平台：https://platform.deepseek.com/
2. 注册/登录账号
3. 进入 **"API Keys"** 页面
4. 创建新的 API Key
5. 复制 API Key

### 2. 配置 API Key

打开 `config.js` 文件，配置 API Key：

```javascript
module.exports = {
  // 默认使用的模型: 'deepseek' 或 'openai'
  defaultModel: 'deepseek',

  // DeepSeek API Key（推荐配置）
  DEEPSEEK_KEY: 'your-deepseek-api-key-here',

  // OpenAI API Key（可选）
  OPENAI_KEY: 'your-openai-api-key-here',
};
```

### 3. 重新上传云函数

配置完成后，重新上传云函数使配置生效。

## 模型选择

### 默认模型

在 `config.js` 中设置 `defaultModel` 来指定默认使用的模型：

```javascript
defaultModel: 'deepseek',  // 默认使用 DeepSeek
// 或
defaultModel: 'openai',    // 默认使用 OpenAI
```

### 动态选择模型（可选）

如果需要在前端动态选择模型，可以在调用时传入 `model` 参数：

```javascript
uniCloud.callFunction({
  name: 'aiExplain',
  data: {
    type: 'liuyao',
    data: { gua: gua },
    model: 'deepseek',  // 或 'openai'
  },
});
```

## 模型对比

| 特性 | DeepSeek | OpenAI |
|------|----------|--------|
| 国内访问速度 | ✅ 快 | ⚠️ 较慢 |
| 价格 | ✅ 便宜 | ⚠️ 较贵 |
| 模型质量 | ✅ 优秀 | ✅ 优秀 |
| API 稳定性 | ✅ 稳定 | ✅ 稳定 |

## 推荐配置

- **国内用户**：推荐使用 DeepSeek，速度快且价格便宜
- **国际用户**：可以使用 OpenAI 或 DeepSeek
- **备用方案**：同时配置两个 API Key，一个失败时自动切换到另一个

## 注意事项

⚠️ **安全提示**：
- 不要将包含真实 API Key 的 `config.js` 提交到 Git 仓库
- 确保 `config.js` 在 `.gitignore` 中
- 定期检查 API Key 的使用情况和余额

## 故障排查

### 如果 DeepSeek 调用失败

1. 检查 API Key 是否正确配置
2. 检查 API Key 是否有余额
3. 查看云函数日志中的详细错误信息
4. 如果 DeepSeek 不可用，会自动尝试使用 OpenAI（如果已配置）

### 如果两个模型都失败

1. 检查网络连接
2. 检查 API Key 是否有效
3. 查看云函数日志
4. 确认 API Key 有足够的余额
