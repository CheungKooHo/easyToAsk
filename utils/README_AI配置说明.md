# AI 解卦功能配置说明

## 架构说明

本项目使用 **uniCloud 云函数** 调用 OpenAI API 进行解卦，API Key 安全地存储在云端，不会暴露在前端代码中。

## 配置步骤

### 第一步：关联 uniCloud 服务空间

1. 在 HBuilderX 中：
   - 右键点击 `uniCloud-tcb` 目录
   - 选择 **"关联服务空间"** 或 **"初始化服务空间"**
   - 如果没有服务空间，选择 **"创建服务空间"**
   - 如果已有服务空间，选择 **"关联已有服务空间"**

2. 选择服务空间类型：
   - **阿里云**：推荐，稳定可靠
   - **腾讯云**：也可以使用

### 第二步：配置 OpenAI API Key

1. 获取 OpenAI API Key：
   - 访问：https://platform.openai.com/api-keys
   - 登录 OpenAI 账号
   - 创建新的 API Key
   - 复制 API Key（格式类似：`sk-xxxxxxxxxxxxx`）

2. 配置环境变量（推荐方式）：
   - 在 HBuilderX 中上传云函数后
   - 在云函数管理界面找到 `aiExplain`
   - 点击 **"配置"** 或 **"环境变量"**
   - 添加环境变量：
     - 变量名：`OPENAI_KEY`
     - 变量值：你的 OpenAI API Key

3. 或者直接修改代码（不推荐用于生产环境）：
   - 打开 `uniCloud-tcb/cloudfunctions/aiExplain/index.js`
   - 找到第 7 行：`apiKey: process.env.OPENAI_KEY`
   - 可以临时改为：`apiKey: process.env.OPENAI_KEY || 'sk-your-api-key-here'`

### 第三步：上传云函数

1. 上传云函数：
   - 右键点击 `uniCloud-tcb/cloudfunctions/aiExplain`
   - 选择 **"上传部署"** → **"上传部署（云端安装依赖）"**
   - 等待上传完成（首次上传会安装依赖，需要几分钟）

2. 验证上传：
   - 在 HBuilderX 的云函数列表中查看
   - 确认 `aiExplain` 云函数状态为 **"运行中"**

### 第四步：测试

1. 运行小程序
2. 进行六爻起卦操作
3. 点击"解卦"按钮
4. 查看是否能正常获取解卦结果

## 常见问题

### Q1: 提示"应用未关联服务空间"
**解决方案**：按照第一步重新关联服务空间

### Q2: 云函数返回"当前解析未完成，请稍后再试"
**可能原因**：
- OpenAI API Key 未配置或无效
- API Key 余额不足
- 网络问题

**解决方案**：
- 检查环境变量 `OPENAI_KEY` 是否正确配置
- 登录 OpenAI 控制台查看 API Key 状态和余额
- 检查网络连接

### Q3: 云函数上传失败
**可能原因**：
- 网络问题
- 依赖安装失败
- 权限问题

**解决方案**：
- 重试上传
- 检查 HBuilderX 是否登录
- 确认服务空间状态正常
- 检查 `package.json` 中的依赖是否正确

## 注意事项

⚠️ **安全提示**：
- ✅ API Key 存储在云端环境变量中，不会暴露在前端代码
- ✅ 云函数会自动过滤敏感内容
- ⚠️ 不要将包含真实 API Key 的代码提交到公开仓库
- ⚠️ 定期检查 API Key 的使用情况和余额

## 云函数功能

- **六爻解卦**：根据卦象数组进行解读
- **八字解析**：根据八字信息进行分析
- **内容过滤**：自动过滤敏感词汇
- **安全提示**：在内容末尾添加免责声明

## 需要帮助？

如果遇到问题：
1. 查看 HBuilderX 控制台的错误信息
2. 查看云函数日志
3. 参考 uniCloud 官方文档：https://uniapp.dcloud.net.cn/uniCloud/
