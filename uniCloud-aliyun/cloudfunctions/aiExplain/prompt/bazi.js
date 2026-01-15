function buildBaziPrompt(data) {
  return `
以下是用户的八字信息：

八字：${data.year}年 ${data.month}月 ${data.day}日 ${data.hour}时
五行分布：${JSON.stringify(data.wuxing)}

请进行分析：
1. 性格特征
2. 适合的发展方向
3. 日常建议

要求：
- 不涉及疾病、生死、灾难
- 不预测具体事件
- 偏向自我认知与规划建议
- 内容仅供参考
`;
}

module.exports = { buildBaziPrompt };
