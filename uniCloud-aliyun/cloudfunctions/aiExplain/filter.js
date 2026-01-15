const BLOCK_WORDS = ['必死', '大凶', '灾祸', '血光', '寿命', '疾病', '横死'];

function safeFilter(text) {
  let result = text;
  BLOCK_WORDS.forEach((word) => {
    // 使用正则表达式全局替换，兼容所有 Node.js 版本
    const regex = new RegExp(word, 'g');
    result = result.replace(regex, '＊＊');
  });

  return result + '\n\n※ 本内容基于传统文化生成，仅供参考。';
}

module.exports = { safeFilter };
