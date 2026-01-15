function buildQimenPrompt(data) {
  const { matter, date, juText, jiugong } = data;

  // 格式化九宫格信息
  let jiugongInfo = '';
  if (jiugong && Array.isArray(jiugong)) {
    jiugongInfo = jiugong
      .map((cell, index) => {
        return `${cell.name}${cell.num}宫：天干${
          cell.tianPan || '空'
        }，地盘奇仪${cell.diPan || '空'}，八门${cell.men || '空'}，九星${
          cell.xing || '空'
        }，八神${cell.shen || '空'}`;
      })
      .join('\n');
  }

  return `
以下是用户的奇门遁甲排盘信息：

所问事项: ${matter}
起盘时间：${date}
局数：${juText}

九宫格信息：
${jiugongInfo || '暂无详细排盘信息'}

请根据奇门遁甲的理论进行分析：
1. 整体格局分析
2. 各宫位的吉凶情况
3. 适合的行动方向
4. 需要注意的事项

要求：
- 围绕用户所问事项展开
- 不涉及疾病、生死、灾难
- 不预测具体事件
- 偏向时空分析和行动建议
- 内容仅供参考
- 使用理性、克制的语言
`;
}

module.exports = { buildQimenPrompt };
