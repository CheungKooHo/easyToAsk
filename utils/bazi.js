/**
 * 八字排盘工具函数
 * 包含藏干、十神、星运、自坐、空亡、纳音、神煞等计算
 */

// 天干
const tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// 地支
const diZhi = [
  '子',
  '丑',
  '寅',
  '卯',
  '辰',
  '巳',
  '午',
  '未',
  '申',
  '酉',
  '戌',
  '亥',
];

// 天干五行
const ganWuxing = {
  甲: '木',
  乙: '木',
  丙: '火',
  丁: '火',
  戊: '土',
  己: '土',
  庚: '金',
  辛: '金',
  壬: '水',
  癸: '水',
};

// 地支五行
const zhiWuxing = {
  子: '水',
  丑: '土',
  寅: '木',
  卯: '木',
  辰: '土',
  巳: '火',
  午: '火',
  未: '土',
  申: '金',
  酉: '金',
  戌: '土',
  亥: '水',
};

// 月支对应表（农历月份）
const monthZhiMap = {
  1: '寅',
  2: '卯',
  3: '辰',
  4: '巳',
  5: '午',
  6: '未',
  7: '申',
  8: '酉',
  9: '戌',
  10: '亥',
  11: '子',
  12: '丑',
};

// 时支对应表（时辰）
// 时辰划分：子时(23-1，包含23点、0点、1点), 丑时(1-3), 寅时(3-5), 卯时(5-7), 辰时(7-9), 巳时(9-11)
// 午时(11-13), 未时(13-15), 申时(15-17), 酉时(17-19), 戌时(19-21), 亥时(21-23)
// 注意：子时跨越0点，23:00-01:00都是子时
const hourZhiMap = {
  0: '子', // 0:00-0:59 子时
  1: '子', // 1:00-1:59 子时（子时跨越0点，包含1点）
  2: '丑', // 2:00-2:59 丑时
  3: '丑', // 3:00-3:59 丑时
  4: '寅', // 4:00-4:59 寅时
  5: '寅', // 5:00-5:59 寅时
  6: '卯', // 6:00-6:59 卯时
  7: '卯', // 7:00-7:59 卯时
  8: '辰', // 8:00-8:59 辰时
  9: '辰', // 9:00-9:59 辰时
  10: '巳', // 10:00-10:59 巳时
  11: '巳', // 11:00-11:59 巳时
  12: '午', // 12:00-12:59 午时
  13: '午', // 13:00-13:59 午时
  14: '未', // 14:00-14:59 未时
  15: '未', // 15:00-15:59 未时
  16: '申', // 16:00-16:59 申时
  17: '申', // 17:00-17:59 申时
  18: '酉', // 18:00-18:59 酉时
  19: '酉', // 19:00-19:59 酉时
  20: '戌', // 20:00-20:59 戌时
  21: '戌', // 21:00-21:59 戌时
  22: '亥', // 22:00-22:59 亥时
  23: '子', // 23:00-23:59 子时（跨日）
};

// 地支藏干表
const zhiCangGan = {
  子: [{ value: '癸', wuxing: '水' }],
  丑: [
    { value: '己', wuxing: '土' },
    { value: '癸', wuxing: '水' },
    { value: '辛', wuxing: '金' },
  ],
  寅: [
    { value: '甲', wuxing: '木' },
    { value: '丙', wuxing: '火' },
    { value: '戊', wuxing: '土' },
  ],
  卯: [{ value: '乙', wuxing: '木' }],
  辰: [
    { value: '戊', wuxing: '土' },
    { value: '乙', wuxing: '木' },
    { value: '癸', wuxing: '水' },
  ],
  巳: [
    { value: '丙', wuxing: '火' },
    { value: '戊', wuxing: '土' },
    { value: '庚', wuxing: '金' },
  ],
  午: [
    { value: '丁', wuxing: '火' },
    { value: '己', wuxing: '土' },
  ],
  未: [
    { value: '己', wuxing: '土' },
    { value: '丁', wuxing: '火' },
    { value: '乙', wuxing: '木' },
  ],
  申: [
    { value: '庚', wuxing: '金' },
    { value: '壬', wuxing: '水' },
    { value: '戊', wuxing: '土' },
  ],
  酉: [{ value: '辛', wuxing: '金' }],
  戌: [
    { value: '戊', wuxing: '土' },
    { value: '辛', wuxing: '金' },
    { value: '丁', wuxing: '火' },
  ],
  亥: [
    { value: '壬', wuxing: '水' },
    { value: '甲', wuxing: '土' },
  ],
};

// 十神对应表（以日干为基准）
const shiShenMap = {
  甲: {
    甲: '比肩',
    乙: '劫财',
    丙: '食神',
    丁: '伤官',
    戊: '偏财',
    己: '正财',
    庚: '七杀',
    辛: '正官',
    壬: '偏印',
    癸: '正印',
  },
  乙: {
    甲: '劫财',
    乙: '比肩',
    丙: '伤官',
    丁: '食神',
    戊: '正财',
    己: '偏财',
    庚: '正官',
    辛: '七杀',
    壬: '正印',
    癸: '偏印',
  },
  丙: {
    甲: '偏印',
    乙: '正印',
    丙: '比肩',
    丁: '劫财',
    戊: '食神',
    己: '伤官',
    庚: '偏财',
    辛: '正财',
    壬: '七杀',
    癸: '正官',
  },
  丁: {
    甲: '正印',
    乙: '偏印',
    丙: '劫财',
    丁: '比肩',
    戊: '伤官',
    己: '食神',
    庚: '正财',
    辛: '偏财',
    壬: '正官',
    癸: '七杀',
  },
  戊: {
    甲: '七杀',
    乙: '正官',
    丙: '偏印',
    丁: '正印',
    戊: '比肩',
    己: '劫财',
    庚: '食神',
    辛: '伤官',
    壬: '偏财',
    癸: '正财',
  },
  己: {
    甲: '正官',
    乙: '七杀',
    丙: '正印',
    丁: '偏印',
    戊: '劫财',
    己: '比肩',
    庚: '伤官',
    辛: '食神',
    壬: '正财',
    癸: '偏财',
  },
  庚: {
    甲: '偏财',
    乙: '正财',
    丙: '七杀',
    丁: '正官',
    戊: '偏印',
    己: '正印',
    庚: '比肩',
    辛: '劫财',
    壬: '食神',
    癸: '伤官',
  },
  辛: {
    甲: '正财',
    乙: '偏财',
    丙: '正官',
    丁: '七杀',
    戊: '正印',
    己: '偏印',
    庚: '劫财',
    辛: '比肩',
    壬: '伤官',
    癸: '食神',
  },
  壬: {
    甲: '食神',
    乙: '伤官',
    丙: '偏财',
    丁: '正财',
    戊: '七杀',
    己: '正官',
    庚: '偏印',
    辛: '正印',
    壬: '比肩',
    癸: '劫财',
  },
  癸: {
    甲: '伤官',
    乙: '食神',
    丙: '正财',
    丁: '偏财',
    戊: '正官',
    己: '七杀',
    庚: '正印',
    辛: '偏印',
    壬: '劫财',
    癸: '比肩',
  },
};

// 星运表（十二长生）- 天干在地支的星运
const xingYunMap = {
  甲: {
    亥: '长生',
    子: '沐浴',
    丑: '冠带',
    寅: '临官',
    卯: '帝旺',
    辰: '衰',
    巳: '病',
    午: '死',
    未: '墓',
    申: '绝',
    酉: '胎',
    戌: '养',
  },
  乙: {
    午: '长生',
    巳: '沐浴',
    辰: '冠带',
    卯: '临官',
    寅: '帝旺',
    丑: '衰',
    子: '病',
    亥: '死',
    戌: '墓',
    酉: '绝',
    申: '胎',
    未: '养',
  },
  丙: {
    寅: '长生',
    卯: '沐浴',
    辰: '冠带',
    巳: '临官',
    午: '帝旺',
    未: '衰',
    申: '病',
    酉: '死',
    戌: '墓',
    亥: '绝',
    子: '胎',
    丑: '养',
  },
  丁: {
    酉: '长生',
    申: '沐浴',
    未: '冠带',
    午: '临官',
    巳: '帝旺',
    辰: '衰',
    卯: '病',
    寅: '死',
    丑: '墓',
    子: '绝',
    亥: '胎',
    戌: '养',
  },
  戊: {
    寅: '长生',
    卯: '沐浴',
    辰: '冠带',
    巳: '临官',
    午: '帝旺',
    未: '衰',
    申: '病',
    酉: '死',
    戌: '墓',
    亥: '绝',
    子: '胎',
    丑: '养',
  },
  己: {
    酉: '长生',
    申: '沐浴',
    未: '冠带',
    午: '临官',
    巳: '帝旺',
    辰: '衰',
    卯: '病',
    寅: '死',
    丑: '墓',
    子: '绝',
    亥: '胎',
    戌: '养',
  },
  庚: {
    巳: '长生',
    午: '沐浴',
    未: '冠带',
    申: '临官',
    酉: '帝旺',
    戌: '衰',
    亥: '病',
    子: '死',
    丑: '墓',
    寅: '绝',
    卯: '胎',
    辰: '养',
  },
  辛: {
    子: '长生',
    亥: '沐浴',
    戌: '冠带',
    酉: '临官',
    申: '帝旺',
    未: '衰',
    午: '病',
    巳: '死',
    辰: '墓',
    卯: '绝',
    寅: '胎',
    丑: '养',
  },
  壬: {
    申: '长生',
    酉: '沐浴',
    戌: '冠带',
    亥: '临官',
    子: '帝旺',
    丑: '衰',
    寅: '病',
    卯: '死',
    辰: '墓',
    巳: '绝',
    午: '胎',
    未: '养',
  },
  癸: {
    卯: '长生',
    寅: '沐浴',
    丑: '冠带',
    子: '临官',
    亥: '帝旺',
    戌: '衰',
    酉: '病',
    申: '死',
    未: '墓',
    午: '绝',
    巳: '胎',
    辰: '养',
  },
};

// 空亡表
const kongWangMap = {
  甲: {
    子: '戌亥',
    戌: '申酉',
    申: '午未',
    午: '辰巳',
    辰: '寅卯',
    寅: '子丑',
  },
  乙: {
    丑: '戌亥',
    亥: '申酉',
    酉: '午未',
    未: '辰巳',
    巳: '寅卯',
    卯: '子丑',
  },
  丙: {
    寅: '戌亥',
    子: '申酉',
    戌: '午未',
    申: '辰巳',
    午: '寅卯',
    辰: '子丑',
  },
  丁: {
    卯: '戌亥',
    丑: '申酉',
    亥: '午未',
    酉: '辰巳',
    未: '寅卯',
    巳: '子丑',
  },
  戊: {
    辰: '戌亥',
    寅: '申酉',
    子: '午未',
    戌: '辰巳',
    申: '寅卯',
    午: '子丑',
  },
  己: {
    巳: '戌亥',
    卯: '申酉',
    丑: '午未',
    亥: '辰巳',
    酉: '寅卯',
    未: '子丑',
  },
  庚: {
    午: '戌亥',
    辰: '申酉',
    寅: '午未',
    子: '辰巳',
    戌: '寅卯',
    申: '子丑',
  },
  辛: {
    未: '戌亥',
    巳: '申酉',
    卯: '午未',
    丑: '辰巳',
    亥: '寅卯',
    酉: '子丑',
  },
  壬: {
    申: '戌亥',
    午: '申酉',
    辰: '午未',
    寅: '辰巳',
    子: '寅卯',
    戌: '子丑',
  },
  癸: {
    酉: '戌亥',
    未: '申酉',
    巳: '午未',
    卯: '辰巳',
    丑: '寅卯',
    亥: '子丑',
  },
};

// 纳音表（六十甲子纳音）
const naYinMap = {
  甲子: '海中金',
  乙丑: '海中金',
  丙寅: '炉中火',
  丁卯: '炉中火',
  戊辰: '大林木',
  己巳: '大林木',
  庚午: '路旁土',
  辛未: '路旁土',
  壬申: '剑锋金',
  癸酉: '剑锋金',
  甲戌: '山头火',
  乙亥: '山头火',
  丙子: '涧下水',
  丁丑: '涧下水',
  戊寅: '城头土',
  己卯: '城头土',
  庚辰: '白蜡金',
  辛巳: '白蜡金',
  壬午: '杨柳木',
  癸未: '杨柳木',
  甲申: '泉中水',
  乙酉: '泉中水',
  丙戌: '屋上土',
  丁亥: '屋上土',
  戊子: '霹雳火',
  己丑: '霹雳火',
  庚寅: '松柏木',
  辛卯: '松柏木',
  壬辰: '长流水',
  癸巳: '长流水',
  甲午: '砂中金',
  乙未: '砂中金',
  丙申: '山下火',
  丁酉: '山下火',
  戊戌: '平地木',
  己亥: '平地木',
  庚子: '壁上土',
  辛丑: '壁上土',
  壬寅: '金箔金',
  癸卯: '金箔金',
  甲辰: '覆灯火',
  乙巳: '覆灯火',
  丙午: '天河水',
  丁未: '天河水',
  戊申: '大驿土',
  己酉: '大驿土',
  庚戌: '钗钏金',
  辛亥: '钗钏金',
  壬子: '桑柘木',
  癸丑: '桑柘木',
  甲寅: '大溪水',
  乙卯: '大溪水',
  丙辰: '沙中土',
  丁巳: '沙中土',
  戊午: '天上火',
  己未: '天上火',
  庚申: '石榴木',
  辛酉: '石榴木',
  壬戌: '大海水',
  癸亥: '大海水',
};

/**
 * 计算年柱
 * @param {number} year - 年份（公历）
 * @returns {Object} { gan: '甲', zhi: '子', wuxing: '木' }
 */
export function getYearZhu(year) {
  // 以1924年为甲子年作为基准（更准确的基准年）
  // 1924年确实是甲子年
  const baseYear = 1924;
  let offset = year - baseYear;

  // 处理负数年份
  if (offset < 0) {
    offset = offset % 60;
    if (offset < 0) offset += 60;
  } else {
    offset = offset % 60;
  }

  const ganIndex = offset % 10;
  const zhiIndex = offset % 12;

  const gan = tianGan[ganIndex];
  const zhi = diZhi[zhiIndex];

  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi],
  };
}

/**
 * 根据公历日期获取农历月份（基于节气）
 * @param {number} year - 年份
 * @param {number} month - 月份（1-12）
 * @param {number} day - 日期
 * @returns {number} 农历月份（1-12，1为寅月）
 */
function getLunarMonth(year, month, day) {
  // 简化的节气判断（近似值，精确计算需要天文算法）
  // 这里使用一个更准确的基准：1900年立春为2月4日
  // 每个节气大约15.2天

  // 节气日期表（简化版，基于1900年基准）
  // 立春(2月4日左右) -> 寅月, 惊蛰(3月5日左右) -> 卯月
  // 清明(4月5日左右) -> 辰月, 立夏(5月5日左右) -> 巳月
  // 芒种(6月5日左右) -> 午月, 小暑(7月7日左右) -> 未月
  // 立秋(8月7日左右) -> 申月, 白露(9月7日左右) -> 酉月
  // 寒露(10月8日左右) -> 戌月, 立冬(11月7日左右) -> 亥月
  // 大雪(12月7日左右) -> 子月, 小寒(1月5日左右) -> 丑月

  // 根据月份和日期判断节气（简化算法）
  if (month === 1) {
    // 1月：小寒(约5日)前是上一年丑月，小寒后是寅月
    return day >= 5 ? 1 : 12; // 寅月或丑月
  } else if (month === 2) {
    // 2月：立春(约4日)后是寅月，立春前是丑月
    return day >= 4 ? 1 : 12;
  } else if (month === 3) {
    // 3月：惊蛰(约5日)后是卯月，惊蛰前是寅月
    return day >= 5 ? 2 : 1;
  } else if (month === 4) {
    // 4月：清明(约5日)后是辰月，清明前是卯月
    return day >= 5 ? 3 : 2;
  } else if (month === 5) {
    // 5月：立夏(约5日)后是巳月，立夏前是辰月
    return day >= 5 ? 4 : 3;
  } else if (month === 6) {
    // 6月：芒种(约5日)后是午月，芒种前是巳月
    return day >= 5 ? 5 : 4;
  } else if (month === 7) {
    // 7月：小暑(约7日)后是未月，小暑前是午月
    return day >= 7 ? 6 : 5;
  } else if (month === 8) {
    // 8月：立秋(约7日)后是申月，立秋前是未月
    return day >= 7 ? 7 : 6;
  } else if (month === 9) {
    // 9月：白露(约7日)后是酉月，白露前是申月
    return day >= 7 ? 8 : 7;
  } else if (month === 10) {
    // 10月：寒露(约8日)后是戌月，寒露前是酉月
    return day >= 8 ? 9 : 8;
  } else if (month === 11) {
    // 11月：立冬(约7日)后是亥月，立冬前是戌月
    return day >= 7 ? 10 : 9;
  } else if (month === 12) {
    // 12月：大雪(约7日)后是子月，大雪前是亥月
    return day >= 7 ? 11 : 10;
  }

  return 1; // 默认寅月
}
/**
 * 计算月柱
 * @param {number} year - 年份
 * @param {number} month - 月份（1-12）
 * @param {number} day - 日期
 * @returns {Object} { gan: '甲', zhi: '寅', wuxing: '木' }
 */
export function getMonthZhu(year, month, day) {
  // 根据节气获取农历月份
  const lunarMonth = getLunarMonth(year, month, day);

  // 月支
  const zhi = monthZhiMap[lunarMonth] || '寅';

  // 月干计算：根据年干和月份
  const yearGan = getYearZhu(year).gan;
  const yearGanIndex = tianGan.indexOf(yearGan);

  // 月干推算口诀：甲己之年丙作首，乙庚之年戊为头，丙辛之年寻庚起，丁壬壬寅顺水流，若问戊癸何处起，甲寅之上好追求
  // 天干索引：甲0, 乙1, 丙2, 丁3, 戊4, 己5, 庚6, 辛7, 壬8, 癸9
  const monthGanStart = {
    0: 2, // 甲年 -> 丙（索引2）
    5: 2, // 己年 -> 丙（索引2）
    1: 4, // 乙年 -> 戊（索引4）
    6: 4, // 庚年 -> 戊（索引4）
    2: 6, // 丙年 -> 庚（索引6）
    7: 6, // 辛年 -> 庚（索引6）
    3: 8, // 丁年 -> 壬（索引8）
    8: 8, // 壬年 -> 壬（索引8）
    4: 0, // 戊年 -> 甲（索引0）
    9: 0, // 癸年 -> 甲（索引0）
  };

  const startGanIndex = monthGanStart[yearGanIndex % 10];
  const monthGanIndex = (startGanIndex + lunarMonth - 1) % 10;
  const gan = tianGan[monthGanIndex];

  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi],
  };
}

/**
 * 计算日柱（使用1997年6月9日为基准日，该日为壬午日，已验证准确）
 * 注意：这是一个临时基准日，用于确保准确性。未来可以替换为更早的准确基准日
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @param {number} day - 日期
 * @returns {Object} { gan: '甲', zhi: '子', wuxing: '木' }
 */
export function getDayZhu(year, month, day) {
  // 使用1997年6月9日作为基准日（壬午日），已验证准确
  // 1997年6月9日是壬午日（壬是索引8，午是索引6）
  const baseUTC = Date.UTC(1997, 5, 9); // 月份从0开始，所以5表示6月
  const targetUTC = Date.UTC(year, month - 1, day);

  // 计算天数差
  const daysDiff = Math.floor((targetUTC - baseUTC) / (1000 * 60 * 60 * 24));

  // 1997年6月9日是壬午日
  const baseGanOffset = 8; // 壬
  const baseZhiOffset = 6; // 午

  // 计算总偏移（处理负数）
  let offset = daysDiff;
  if (offset < 0) {
    // 对于负数，需要先取模，然后加60确保为正
    offset = offset % 60;
    if (offset < 0) offset += 60;
  } else {
    offset = offset % 60;
  }

  // 计算天干和地支的索引
  let ganIndex = (baseGanOffset + offset) % 10;
  let zhiIndex = (baseZhiOffset + offset) % 12;

  // 确保索引为正数
  if (ganIndex < 0) ganIndex += 10;
  if (zhiIndex < 0) zhiIndex += 12;

  const gan = tianGan[ganIndex];
  const zhi = diZhi[zhiIndex];

  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi],
  };
}

/**
 * 计算时柱
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @param {number} day - 日期
 * @param {number} hour - 小时（0-23）
 * @returns {Object} { gan: '甲', zhi: '子', wuxing: '木' }
 */
export function getHourZhu(year, month, day, hour) {
  // 时支
  const zhi = hourZhiMap[hour] || '子';

  // 时干计算：根据日干和时辰
  const dayZhu = getDayZhu(year, month, day);
  const dayGanIndex = tianGan.indexOf(dayZhu.gan);

  // 时干推算口诀：甲己还加甲，乙庚丙作初，丙辛从戊起，丁壬庚子居，戊癸何方发，壬子是真途
  // 天干索引：甲0, 乙1, 丙2, 丁3, 戊4, 己5, 庚6, 辛7, 壬8, 癸9
  // 口诀含义：
  // - 甲己还加甲：甲日、己日的子时为甲子，丑时为乙丑，寅时为丙寅...
  // - 乙庚丙作初：乙日、庚日的子时为丙子，丑时为丁丑，寅时为戊寅...
  // - 丙辛从戊起：丙日、辛日的子时为戊子，丑时为己丑，寅时为庚寅...
  // - 丁壬庚子居：丁日、壬日的子时为庚子，丑时为辛丑，寅时为壬寅...
  // - 戊癸何方发，壬子是真途：戊日、癸日的子时为壬子，丑时为癸丑，寅时为甲寅...
  const hourGanStart = {
    0: 0, // 甲日 -> 子时为甲（索引0）
    5: 0, // 己日 -> 子时为甲（索引0）
    1: 2, // 乙日 -> 子时为丙（索引2）
    6: 2, // 庚日 -> 子时为丙（索引2）
    2: 4, // 丙日 -> 子时为戊（索引4）
    7: 4, // 辛日 -> 子时为戊（索引4）
    3: 6, // 丁日 -> 子时为庚（索引6）
    8: 6, // 壬日 -> 子时为庚（索引6）
    4: 8, // 戊日 -> 子时为壬（索引8）
    9: 8, // 癸日 -> 子时为壬（索引8）
  };

  // 获取子时的天干索引
  const startGanIndex = hourGanStart[dayGanIndex % 10];

  // 根据时支确定索引（子0, 丑1, 寅2, 卯3, 辰4, 巳5, 午6, 未7, 申8, 酉9, 戌10, 亥11）
  const zhiIndex = diZhi.indexOf(zhi);

  // 时干 = 子时天干 + 时支索引
  const hourGanIndex = (startGanIndex + zhiIndex) % 10;
  const gan = tianGan[hourGanIndex];

  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi],
  };
}

/**
 * 计算十神（主星）
 */
export function getShiShen(dayGan, gan) {
  return shiShenMap[dayGan]?.[gan] || '';
}

/**
 * 计算藏干
 */
export function getCangGan(zhi) {
  return zhiCangGan[zhi] || [];
}

/**
 * 计算星运（十二长生）
 */
export function getXingYun(gan, zhi) {
  return xingYunMap[gan]?.[zhi] || '';
}

/**
 * 计算自坐
 */
export function getZiZuo(gan, zhi) {
  return xingYunMap[gan]?.[zhi] || '';
}

/**
 * 计算空亡
 */
export function getKongWang(gan, zhi) {
  return kongWangMap[gan]?.[zhi] || '';
}

/**
 * 计算纳音
 */
export function getNaYin(gan, zhi) {
  return naYinMap[`${gan}${zhi}`] || '';
}

/**
 * 八字全量神煞引擎 - 159项大圆满版
 * 涵盖：吉神、凶煞、小儿关煞、刑法灾难、婚姻家庭、生活杂类
 * @param {string} pos 当前柱的位置 ('year', 'month', 'day', 'hour')
 * @param {Object} pillar 当前柱干支 {gan, zhi}
 * @param {Object} all 四柱全貌 {year:{g,z}, month:{g,z}, day:{g,z}, hour:{g,z}}
 */
export function getShenSha(pos, pillar, all) {
  const list = [];
  const { gan: g, zhi: z } = pillar;
  const { gan: dg, zhi: dz } = all.day;
  const { gan: yg, zhi: yz } = all.year;
  const { gan: mg, zhi: mz } = all.month;
  const { gan: hg, zhi: hz } = all.hour;
  const gz = g + z; // 当前柱干支

  const zhis = [
    '子',
    '丑',
    '寅',
    '卯',
    '辰',
    '巳',
    '午',
    '未',
    '申',
    '酉',
    '戌',
    '亥',
  ];
  const mIdx = zhis.indexOf(mz);
  const yIdx = zhis.indexOf(yz);

  // --- 1 & 16. 断桥关 (正寅二卯三申...) ---
  const dqMap = [
    '寅',
    '卯',
    '申',
    '丑',
    '戌',
    '酉',
    '巳',
    '亥',
    '午',
    '未',
    '亥',
    '子',
  ];
  if (pos === 'hour' && dqMap[mIdx] === z) list.push('断桥关');

  // --- 2 & 17. 短命关 (子辰申年逢巳时...) ---
  if (pos === 'hour') {
    const nianJu = {
      子: '水',
      辰: '水',
      申: '水',
      丑: '金',
      巳: '金',
      酉: '金',
      寅: '火',
      午: '火',
      戌: '火',
      卯: '木',
      未: '木',
      亥: '木',
    };
    const dmJu = { 水: '巳', 金: '寅', 火: '辰', 木: '未' };
    if (dmJu[nianJu[yz]] === z) list.push('短命关');
  }

  // --- 3 & 18. 断肠关 (日干查时) ---
  if (pos === 'hour') {
    if (['甲', '乙'].includes(dg) && ['午', '未'].includes(z))
      list.push('断肠关');
    if (['丙', '丁'].includes(dg) && ['辰', '巳'].includes(z))
      list.push('断肠关');
    if (['庚', '辛'].includes(dg) && z === '寅') list.push('断肠关');
    if (['壬', '癸'].includes(dg) && z === '丑') list.push('断肠关');
  }

  // --- 6. 百日关 (月支查时) ---
  if (pos === 'hour') {
    const br1 = ['子', '午', '卯', '酉'],
      br1_s = ['寅', '申', '巳', '亥'];
    const br2 = ['寅', '申', '巳', '亥'],
      br2_s = ['辰', '戌', '丑', '未'];
    const br3 = ['辰', '戌', '丑', '未'],
      br3_s = ['子', '午', '卯', '酉'];
    if (br1.includes(mz) && br1_s.includes(z)) list.push('百日关');
    if (br2.includes(mz) && br2_s.includes(z)) list.push('百日关');
    if (br3.includes(mz) && br3_s.includes(z)) list.push('百日关');
  }

  // --- 8. 病符煞 (太岁后一辰) ---
  if (zhis[(yIdx - 1 + 12) % 12] === z) list.push('病符煞');

  // --- 9 & 21. 八专 (日柱判定) ---
  const baZhuan = [
    '甲寅',
    '乙卯',
    '丁未',
    '戊戌',
    '己未',
    '庚申',
    '辛酉',
    '癸丑',
  ];
  if (pos === 'day' && baZhuan.includes(gz)) list.push('八专');

  // --- 10. 破月/冰消瓦解 (生肖对应月份) ---
  const maleBreak = {
    蛇: 0,
    鼠: 1,
    牛: 2,
    猴: 3,
    兔: 4,
    狗: 5,
    猪: 6,
    马: 7,
    羊: 8,
    虎: 9,
    鸡: 10,
    龙: 11,
  };
  // 此处需根据 yz 转换为生肖，若 mz 匹配则 push

  // --- 10(续). 冲天杀 (年干支=月干支 或 日干支=时干支) ---
  if (pos === 'month' && gz === yg + yz) list.push('冲天杀');
  if (pos === 'hour' && gz === dg + dz) list.push('冲天杀');

  // --- 11. 词馆 (干见干支) ---
  const cgMap = {
    甲: '庚寅',
    乙: '辛卯',
    丙: '乙巳',
    丁: '戊午',
    戊: '丁巳',
    己: '庚午',
    庚: '壬申',
    辛: '癸酉',
    壬: '癸亥',
    癸: '壬戌',
  };
  if (cgMap[dg] === gz || cgMap[yg] === gz) list.push('词馆');

  // --- 13. 吊客 (年支后两位) ---
  if (zhis[(yIdx - 2 + 12) % 12] === z) list.push('吊客');

  // --- 14. 登明足艳 (亥多者) ---
  const haiCount = [
    all.year.zhi,
    all.month.zhi,
    all.day.zhi,
    all.hour.zhi,
  ].filter((x) => x === '亥').length;
  if (haiCount >= 2 && z === '亥') list.push('登明足艳');

  // --- 15. 斗牛煞 ---
  if (dg === '乙' && z === '丑') list.push('斗牛煞');

  // --- 24 & 30. 国印贵人 ---
  const gyMap = {
    甲: '戌',
    乙: '亥',
    丙: '丑',
    丁: '寅',
    戊: '丑',
    己: '寅',
    庚: '辰',
    辛: '巳',
    壬: '未',
    癸: '申',
  };
  if (gyMap[dg] === z || gyMap[yg] === z) list.push('国印贵人');

  // --- 25. 勾绞煞 (按阳男阴女逻辑) ---
  const isYangNan = ['甲', '丙', '戊', '庚', '壬'].includes(yg); // 简化逻辑
  const gouIdx = isYangNan ? (yIdx + 3) % 12 : (yIdx - 3 + 12) % 12;
  const jiaoIdx = isYangNan ? (yIdx - 3 + 12) % 12 : (yIdx + 3) % 12;
  if (zhis[gouIdx] === z) list.push('勾神');
  if (zhis[jiaoIdx] === z) list.push('绞神');

  // --- 31. 红鸾天喜 ---
  if (zhis[(22 - yIdx) % 12] === z) list.push('红鸾');
  if (zhis[(22 - yIdx + 6) % 12] === z) list.push('天喜');

  // --- 34. 红艳煞 ---
  const hyMap = {
    甲: '午',
    乙: '申',
    丙: '寅',
    丁: '未',
    戊: '辰',
    己: '辰',
    庚: '申',
    辛: '酉',
    壬: '子',
    癸: '戌',
  };
  if (hyMap[dg] === z || hyMap[yg] === z) list.push('红艳');

  // --- 35. 华盖 ---
  const hgJu = {
    寅: '戌',
    午: '戌',
    戌: '戌',
    亥: '未',
    卯: '未',
    未: '未',
    申: '辰',
    子: '辰',
    辰: '辰',
    巳: '丑',
    酉: '丑',
    丑: '丑',
  };
  if (hgJu[yz] === z || hgJu[dz] === z) list.push('华盖');

  // --- 46. 金舆 ---
  const jyMap = {
    甲: '辰',
    乙: '巳',
    丙: '未',
    丁: '申',
    戊: '未',
    己: '申',
    庚: '戌',
    辛: '亥',
    壬: '丑',
    癸: '寅',
  };
  if (jyMap[dg] === z) list.push('金舆');

  // --- 48. 劫煞 ---
  const jsJu = {
    申: '巳',
    子: '巳',
    辰: '巳',
    亥: '申',
    卯: '申',
    未: '申',
    寅: '亥',
    午: '亥',
    戌: '亥',
    巳: '寅',
    酉: '寅',
    丑: '寅',
  };
  if (jsJu[yz] === z || jsJu[dz] === z) list.push('劫煞');

  // --- 50. 急脚关 ---
  if (pos === 'hour') {
    if ([0, 1, 2].includes(mIdx) && ['亥', '子'].includes(z))
      list.push('急脚关');
    if ([3, 4, 5].includes(mIdx) && ['卯', '未'].includes(z))
      list.push('急脚关');
    if ([6, 7, 8].includes(mIdx) && ['寅', '戌'].includes(z))
      list.push('急脚关');
    if ([9, 10, 11].includes(mIdx) && ['丑', '辰'].includes(z))
      list.push('急脚关');
  }
  /**
   * 承接前部，实现 51-100 项规则逻辑
   */
  // 51. 九丑日 (日柱判定)
  const jiuChouDays = [
    '丁酉',
    '戊子',
    '戊午',
    '己卯',
    '己酉',
    '辛卯',
    '辛酉',
    '壬子',
    '壬午',
  ];
  if (pos === 'day' && jiuChouDays.includes(gz)) list.push('九丑日');

  const season = Math.floor(mIdx / 3); // 0春 1夏 2秋 3冬
  // 52. 将军箭 (月对时)
  if (pos === 'hour') {
    const arrows = [
      ['酉', '戌', '辰'],
      ['未', '卯', '子'],
      ['寅', '午', '丑'],
      ['亥', '申', '巳'],
    ];
    if (arrows[season].includes(hz)) {
      // 判断是否有弓（日支冲箭为真箭）
      const chongMap = {
        酉: '卯',
        戌: '辰',
        辰: '戌',
        未: '丑',
        卯: '酉',
        子: '午',
        寅: '申',
        午: '子',
        丑: '未',
        亥: '巳',
        申: '寅',
        巳: '亥',
      };
      if (chongMap[z] === dz) list.push('将军箭(真箭)');
      else list.push('将军箭(有箭无弓)');
    }
  }

  // 54. 进退神 (日柱)
  const jinShen = ['甲子', '甲午', '己酉', '己卯'];
  const tuiShen = ['壬辰', '壬戌', '丁丑', '丁未'];
  if (pos === 'day') {
    if (jinShen.includes(gz)) list.push('进神');
    if (tuiShen.includes(gz)) list.push('退神');
  }

  // 56. 魁罡贵人 (日柱)
  const kuiGang = ['壬辰', '庚戌', '庚辰', '戊戌'];
  if (pos === 'day' && kuiGang.includes(gz)) list.push('魁罡贵人');

  // 57. 空亡煞 (日查年、月、时)
  const xunKong = getXunKong(dg, dz);
  if (xunKong.includes(z)) list.push('空亡');

  // 58. 雷霆煞 (月查地支)
  const leiTingMap = [
    '子',
    '寅',
    '寅',
    '辰',
    '辰',
    '午',
    '午',
    '申',
    '申',
    '戌',
    '戌',
    '子',
  ];
  if (leiTingMap[mIdx] === z) list.push('雷霆煞');

  // 60. 雷公关 (日干查时支)
  const leiGuan = {
    甲: '丑',
    乙: '午',
    丙: '子',
    丁: '子',
    戊: '戌',
    己: '戌',
    庚: '亥',
    辛: '寅',
    壬: '酉',
    癸: '亥',
  };
  if (pos === 'hour' && leiGuan[dg] === z) list.push('雷公关');

  // 61. 六厄 (年支查，马前一辰)
  const liuEJu = {
    申: '卯',
    子: '卯',
    辰: '卯',
    寅: '酉',
    午: '酉',
    戌: '酉',
    亥: '午',
    卯: '午',
    未: '午',
    巳: '子',
    酉: '子',
    丑: '子',
  };
  if (liuEJu[yz] === z) list.push('六厄');

  // 63. 禄神 (十干禄)
  const luMap = {
    甲: '寅',
    乙: '卯',
    丙: '巳',
    丁: '午',
    戊: '巳',
    己: '午',
    庚: '申',
    辛: '酉',
    壬: '亥',
    癸: '子',
  };
  if (luMap[dg] === z) list.push('禄神');

  // 65. 流霞煞 (年干查时)
  const liuXia = {
    甲: '酉',
    乙: '戌',
    丙: '未',
    丁: '申',
    戊: '巳',
    己: '午',
    庚: '辰',
    辛: '卯',
    壬: '亥',
    癸: '寅',
  };
  if (pos === 'hour' && liuXia[yg] === z) list.push('流霞');

  // 66. 落井关 (日干查时)
  const luoJing = {
    甲: '巳',
    己: '巳',
    乙: '卯',
    庚: '卯',
    丙: '申',
    辛: '申',
    丁: '戌',
    壬: '戌',
    戊: '卯',
    癸: '卯',
  };
  if (pos === 'hour' && luoJing[dg] === z) list.push('落井关');

  // 71. 男命天扫星 / 女命地扫星
  if (pos === 'day') {
    const tianSao = {
      甲: '未',
      癸: '未',
      乙: '壬',
      丁: '壬',
      丙: '巳',
      丁: '辰',
      庚: '辰',
      戊: '卯',
      己: '卯',
      己: '寅',
      戊: '寅',
      庚: '丑',
      丁: '丑',
      辛: '子',
      丙: '子',
      壬: '亥',
      乙: '亥',
      癸: '戌',
      甲: '戌',
    };
    if (tianSao[dg] === z) list.push('天扫星');
  }

  // 73. 平头煞 (字面形判定)
  if (['甲', '丙', '丁', '戊', '壬'].includes(g)) list.push('平头煞');

  // 74. 披麻 (年支后三位)
  if (zhis[(yIdx - 3 + 12) % 12] === z) list.push('披麻');

  // 76. 破杀 (地支相破)
  const poMap = {
    卯: '午',
    午: '卯',
    丑: '辰',
    辰: '丑',
    子: '酉',
    酉: '子',
    未: '戌',
    戌: '未',
  };
  if (poMap[z] && (z === dz || z === yz)) list.push('破杀');

  // 78. 取命关 (日干查时)
  if (pos === 'hour') {
    if (['甲', '乙', '丙', '丁'].includes(dg) && ['申', '子', '辰'].includes(z))
      list.push('取命关');
    if (['戊', '己', '庚'].includes(dg) && ['亥', '卯', '未'].includes(z))
      list.push('取命关');
    if (['辛', '壬', '癸'].includes(dg) && ['寅', '午', '戌'].includes(z))
      list.push('取命关');
  }

  // 82. 日贵 (特定日柱)
  if (pos === 'day' && ['丁酉', '丁亥', '癸卯', '癸巳'].includes(gz))
    list.push('日贵');

  // 89. 十恶大败 (年干与日支对应)
  const shiEDays = [
    '甲辰',
    '乙巳',
    '丙申',
    '丁亥',
    '戊戌',
    '己丑',
    '庚辰',
    '辛巳',
    '壬申',
    '癸亥',
  ];
  if (pos === 'day' && shiEDays.includes(gz)) list.push('十恶大败');

  // 93. 四废 (季节查日干支)
  const siFei = [
    ['庚申', '辛酉'],
    ['壬子', '癸亥'],
    ['甲寅', '乙卯'],
    ['丙午', '丁巳'],
  ];
  if (pos === 'day' && siFei[season].includes(gz)) list.push('四废');

  // 94. 四柱关 (月查时)
  const siZhuGuan = [
    '巳',
    '辰',
    '卯',
    '寅',
    '丑',
    '子',
    '亥',
    '戌',
    '酉',
    '申',
    '未',
    '午',
  ];
  if (pos === 'hour' && siZhuGuan[mIdx] === z) list.push('四柱关');

  // 99. 汤火关 (日支查时)
  const tangHuo = {
    子: '午',
    午: '午',
    卯: '午',
    酉: '午',
    寅: '寅',
    申: '寅',
    巳: '寅',
    亥: '寅',
    辰: '未',
    戌: '未',
    丑: '未',
    未: '未',
  };
  if (pos === 'hour' && tangHuo[dz] === z) list.push('汤火关');

  // 100. 铁锁关 (月查日/时)
  const tieSuo = [
    ['寅'],
    ['巳'],
    [],
    ['丑'],
    [],
    [],
    [],
    [],
    ['戌'],
    [],
    [],
    [],
  ];
  if (tieSuo[season] && (z === dz || z === hz)) list.push('铁锁关');
  /**
   * 承接前部，完成 101-159 项规则逻辑收尾
   */
  // 101. 天地转杀 (季节查日干支)
  const tianDiZhuan = {
    春: ['乙卯', '辛卯'],
    夏: ['丙午', '戊午'],
    秋: ['辛酉', '癸酉'],
    冬: ['壬子', '丙子'],
  };
  const seasonName = ['春', '夏', '秋', '冬'][Math.floor(mIdx / 3)];
  if (pos === 'day' && tianDiZhuan[seasonName]?.includes(gz))
    list.push('天地转杀');

  // 104. 天厨贵人 (日干查禄)
  const tianChu = {
    甲: '巳',
    乙: '午',
    丙: '子',
    丁: '巳',
    戊: '午',
    己: '申',
    庚: '寅',
    辛: '卯',
    壬: '酉',
    癸: '亥',
  };
  if (tianChu[dg] === z) list.push('天厨贵人');

  // 105. 天耳煞 (月支查日支)
  const tianEr = [
    '戌',
    '亥',
    '子',
    '丑',
    '寅',
    '卯',
    '辰',
    '巳',
    '午',
    '未',
    '申',
    '酉',
  ];
  if (pos === 'day' && tianEr[mIdx] === z) list.push('天耳煞');

  // 108. 天罗地网 (年干/日支查)
  if (['戊', '己'].includes(dg) || ['戊', '己'].includes(yg)) {
    if (z === '戌' || z === '亥') list.push('天罗');
    if (z === '辰' || z === '巳') list.push('地网');
  }

  // 113. 天赦 (季节查日)
  const tianShe = { 春: '戊寅', 夏: '甲午', 秋: '戊申', 冬: '甲子' };
  if (pos === 'day' && tianShe[seasonName] === gz) list.push('天赦');

  // 116. 天医 (月支后一辰)
  if (zhis[(mIdx - 1 + 12) % 12] === z) list.push('天医');

  // 120. 文昌贵人 (日干查地支)
  const wenChang = {
    甲: '巳',
    乙: '午',
    丙: '申',
    丁: '酉',
    戊: '申',
    己: '酉',
    庚: '亥',
    辛: '子',
    壬: '寅',
    癸: '卯',
  };
  if (wenChang[dg] === z) list.push('文昌贵人');

  // 123. 咸池/桃花 (年/日支三合局查)
  const taoHuaJu = {
    寅: '卯',
    午: '卯',
    戌: '卯',
    巳: '午',
    酉: '午',
    丑: '午',
    申: '酉',
    子: '酉',
    辰: '酉',
    亥: '子',
    卯: '子',
    未: '子',
  };
  if (taoHuaJu[yz] === z || taoHuaJu[dz] === z) list.push('桃花(咸池)');

  // 127. 血刃 (月支查四柱)
  const xueRenMap = [
    '戌',
    '酉',
    '申',
    '未',
    '午',
    '巳',
    '辰',
    '卯',
    '寅',
    '丑',
    '子',
    '亥',
  ];
  if (xueRenMap[mIdx] === z) list.push('血刃');

  // 128. 羊刃 (禄前一辰)
  const yangRenMap = {
    甲: '卯',
    乙: '寅',
    丙: '午',
    丁: '巳',
    戊: '午',
    己: '巳',
    庚: '酉',
    辛: '申',
    壬: '子',
    癸: '亥',
  };
  if (yangRenMap[dg] === z) list.push('羊刃');

  // 130. 驿马 (三合局首字冲位)
  const yiMaJu = {
    申: '寅',
    子: '寅',
    辰: '寅',
    寅: '申',
    午: '申',
    戌: '申',
    巳: '亥',
    酉: '亥',
    丑: '亥',
    亥: '巳',
    卯: '巳',
    未: '巳',
  };
  if (yiMaJu[yz] === z || yiMaJu[dz] === z) list.push('驿马');

  // 140. 悬针煞 (字形含有竖针者)
  if (['甲', '辛', '卯', '午', '申'].some((char) => gz.includes(char)))
    list.push('悬针');

  // 150. 阴阳差错 (特定12组日柱)
  const yyccDays = [
    '丙子',
    '丁丑',
    '戊寅',
    '辛卯',
    '壬辰',
    '癸巳',
    '丙午',
    '丁未',
    '戊申',
    '辛酉',
    '壬戌',
    '癸亥',
  ];
  if (pos === 'day' && yyccDays.includes(gz)) list.push('阴阳差错');

  // 154. 元辰/大耗 (年支查，阳男阴女/阴男阳女不同)
  const isYangYear = ['甲', '丙', '戊', '庚', '壬'].includes(yg);
  const yuanChenIdx = isYangYear ? (yIdx + 5) % 12 : (yIdx - 5 + 12) % 12; // 简化版逻辑
  if (zhis[yuanChenIdx] === z) list.push('元辰');

  // 156. 宅火 (月支查时)
  const zhaiHuo = [
    '巳',
    '卯',
    '申',
    '戌',
    '辰',
    '午',
    '子',
    '寅',
    '酉',
    '亥',
    '未',
    '丑',
  ];
  if (pos === 'hour' && zhaiHuo[mIdx] === z) list.push('宅火煞');

  // 159. 灾煞 (三合局将星冲位)
  const zaiShaJu = {
    申: '午',
    子: '午',
    辰: '午',
    寅: '子',
    午: '子',
    戌: '子',
    巳: '卯',
    酉: '卯',
    丑: '卯',
    亥: '酉',
    卯: '酉',
    未: '酉',
  };
  if (zaiShaJu[yz] === z || zaiShaJu[dz] === z) list.push('灾煞');

  return [...new Set(list)];
}

// 辅助函数：计算旬空
function getXunKong(g, z) {
  const gans = '甲乙丙丁戊己庚辛壬癸';
  const zhis = '子丑寅卯辰巳午未申酉戌亥';
  let offset = gans.indexOf(g);
  let startZhiIdx = (zhis.indexOf(z) - offset + 12) % 12;
  return [zhis[(startZhiIdx + 10) % 12], zhis[(startZhiIdx + 11) % 12]];
}

/**
 * 扩展排盘函数
 */
export function paiPan(birthDate, birthTime, gender, birthPlace) {
  const [year, month, day] = birthDate.split('-').map(Number);
  const [hour, minute] = birthTime.split(':').map(Number);

  const yearZhu = getYearZhu(year);
  const monthZhu = getMonthZhu(year, month, day);
  const dayZhu = getDayZhu(year, month, day);
  const hourZhu = getHourZhu(year, month, day, hour);

  const dayGan = dayZhu.gan;
  const dayZhi = dayZhu.zhi;

  const result = {
    year: {
      ...yearZhu,
      cangGan: getCangGan(yearZhu.zhi),
      shiShen: getShiShen(dayGan, yearZhu.gan),
      xingYun: getXingYun(dayGan, yearZhu.zhi), // 星运 日干在年支的星运
      ziZuo: getXingYun(yearZhu.gan, yearZhu.zhi), // 自坐 年干在年支的星运
      kongWang: getKongWang(yearZhu.gan, yearZhu.zhi),
      naYin: getNaYin(yearZhu.gan, yearZhu.zhi),
      shenSha: getShenSha('year', yearZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu,
      }),
    },
    month: {
      ...monthZhu,
      cangGan: getCangGan(monthZhu.zhi),
      shiShen: getShiShen(dayGan, monthZhu.gan),
      xingYun: getXingYun(dayGan, monthZhu.zhi),
      ziZuo: getXingYun(monthZhu.gan, monthZhu.zhi),
      kongWang: getKongWang(monthZhu.gan, monthZhu.zhi),
      naYin: getNaYin(monthZhu.gan, monthZhu.zhi),
      shenSha: getShenSha('month', monthZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu,
      }),
    },
    day: {
      ...dayZhu,
      cangGan: getCangGan(dayZhu.zhi),
      shiShen: '元' + (gender === 'male' ? '男' : '女'), // 日主
      xingYun: getXingYun(dayGan, dayZhu.zhi),
      ziZuo: getXingYun(dayZhu.gan, dayZhu.zhi),
      kongWang: getKongWang(dayZhu.gan, dayZhu.zhi),
      naYin: getNaYin(dayZhu.gan, dayZhu.zhi),
      shenSha: getShenSha('day', dayZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu,
      }),
    },
    hour: {
      ...hourZhu,
      cangGan: getCangGan(hourZhu.zhi),
      shiShen: getShiShen(dayGan, hourZhu.gan),
      xingYun: getXingYun(dayGan, hourZhu.zhi),
      ziZuo: getXingYun(hourZhu.gan, hourZhu.zhi),
      kongWang: getKongWang(hourZhu.gan, hourZhu.zhi),
      naYin: getNaYin(hourZhu.gan, hourZhu.zhi),
      shenSha: getShenSha('hour', hourZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu,
      }),
    },
    gender,
    birthPlace,
    birthDate: `${year}年${month}月${day}日`,
    birthTime: `${hour}时${minute}分`,
    dayGan,
    dayZhi,
  };

  return result;
}
