function buildLiuyaoPrompt(data) {
  // 处理完整的爻信息
  const { gua, matter, upperGua, lowerGua, guaName } = data;

  // 构建卦象信息
  let guaInfoText = '';
  if (guaName) {
    guaInfoText = `\n本卦：${guaName}`;
  }
  if (upperGua && lowerGua) {
    guaInfoText += `\n上卦：${upperGua}（上三爻）`;
    guaInfoText += `\n下卦：${lowerGua}（下三爻）`;
  }

  // 构建爻的描述
  const yaoDescriptions = gua.map((yao, index) => {
    const positionNames = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];
    const position = positionNames[index] || `第${index + 1}爻`;

    if (typeof yao === 'object' && yao.type) {
      // 完整爻信息
      const yaoType = yao.type;
      const yaoName = yao.name || '';
      const isChange = yao.isChange || false;
      const changeMark = isChange ? '（动爻）' : '（静爻）';

      let description = `${position}：${yaoName}${changeMark}`;

      if (yaoType === 'laoyang') {
        description += ' - 老阳，三个正面，动爻，要变为阴爻';
      } else if (yaoType === 'shaoyang') {
        description += ' - 少阳，一个反面两个正面，静爻，阳爻';
      } else if (yaoType === 'shaoyin') {
        description += ' - 少阴，两个反面一个正面，静爻，阴爻';
      } else if (yaoType === 'laoyin') {
        description += ' - 老阴，三个反面，动爻，要变为阳爻';
      }

      return description;
    } else {
      // 兼容旧格式（0或1）
      const yaoValue = yao === 1 || yao === '1' ? 1 : 0;
      return `${position}：${yaoValue === 1 ? '阳爻' : '阴爻'}（静爻）`;
    }
  });

  const yaoText = yaoDescriptions.join('\n');

  // 识别动爻
  const changeYaos = gua
    .map((yao, index) => {
      if (typeof yao === 'object' && yao.isChange) {
        return index + 1;
      }
      return null;
    })
    .filter((index) => index !== null);

  const changeText =
    changeYaos.length > 0
      ? `\n动爻：第${changeYaos.join('、')}爻（需要变卦分析）`
      : '\n无动爻（静卦）';

  return `
以下是一次六爻起卦结果：${guaInfoText}

${yaoText}${changeText};
用户所问事项为${matter}
请结合本卦、上卦、下卦的含义，从以下角度进行解读：
1. 当前状态与处境（结合本卦的整体含义）
2. 事情发展的趋势（结合上卦和下卦的相互作用）
3. 行动建议（基于卦象的整体分析）
${
  changeYaos.length > 0
    ? '4. 动爻变化的影响（如有动爻，需要分析变卦的影响）'
    : ''
}

要求：
- 围绕用户所问事项展开
- 结合上卦、下卦、本卦的具体含义进行分析
- 不涉及生死、疾病、灾祸
- 不使用绝对性判断
- 使用理性、中性、现代语言
- 结论仅供参考
- 如有动爻，需要分析变卦的影响
`;
}

module.exports = { buildLiuyaoPrompt };
