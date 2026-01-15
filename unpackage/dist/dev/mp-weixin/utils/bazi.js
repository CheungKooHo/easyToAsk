"use strict";
const tianGan = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const diZhi = [
  "子",
  "丑",
  "寅",
  "卯",
  "辰",
  "巳",
  "午",
  "未",
  "申",
  "酉",
  "戌",
  "亥"
];
const ganWuxing = {
  甲: "木",
  乙: "木",
  丙: "火",
  丁: "火",
  戊: "土",
  己: "土",
  庚: "金",
  辛: "金",
  壬: "水",
  癸: "水"
};
const zhiWuxing = {
  子: "水",
  丑: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巳: "火",
  午: "火",
  未: "土",
  申: "金",
  酉: "金",
  戌: "土",
  亥: "水"
};
const monthZhiMap = {
  1: "寅",
  2: "卯",
  3: "辰",
  4: "巳",
  5: "午",
  6: "未",
  7: "申",
  8: "酉",
  9: "戌",
  10: "亥",
  11: "子",
  12: "丑"
};
const hourZhiMap = {
  0: "子",
  // 0:00-0:59 子时
  1: "子",
  // 1:00-1:59 子时（子时跨越0点，包含1点）
  2: "丑",
  // 2:00-2:59 丑时
  3: "丑",
  // 3:00-3:59 丑时
  4: "寅",
  // 4:00-4:59 寅时
  5: "寅",
  // 5:00-5:59 寅时
  6: "卯",
  // 6:00-6:59 卯时
  7: "卯",
  // 7:00-7:59 卯时
  8: "辰",
  // 8:00-8:59 辰时
  9: "辰",
  // 9:00-9:59 辰时
  10: "巳",
  // 10:00-10:59 巳时
  11: "巳",
  // 11:00-11:59 巳时
  12: "午",
  // 12:00-12:59 午时
  13: "午",
  // 13:00-13:59 午时
  14: "未",
  // 14:00-14:59 未时
  15: "未",
  // 15:00-15:59 未时
  16: "申",
  // 16:00-16:59 申时
  17: "申",
  // 17:00-17:59 申时
  18: "酉",
  // 18:00-18:59 酉时
  19: "酉",
  // 19:00-19:59 酉时
  20: "戌",
  // 20:00-20:59 戌时
  21: "戌",
  // 21:00-21:59 戌时
  22: "亥",
  // 22:00-22:59 亥时
  23: "子"
  // 23:00-23:59 子时（跨日）
};
const zhiCangGan = {
  子: [{ value: "癸", wuxing: "水" }],
  丑: [
    { value: "己", wuxing: "土" },
    { value: "癸", wuxing: "水" },
    { value: "辛", wuxing: "金" }
  ],
  寅: [
    { value: "甲", wuxing: "木" },
    { value: "丙", wuxing: "火" },
    { value: "戊", wuxing: "土" }
  ],
  卯: [{ value: "乙", wuxing: "木" }],
  辰: [
    { value: "戊", wuxing: "土" },
    { value: "乙", wuxing: "木" },
    { value: "癸", wuxing: "水" }
  ],
  巳: [
    { value: "丙", wuxing: "火" },
    { value: "戊", wuxing: "土" },
    { value: "庚", wuxing: "金" }
  ],
  午: [
    { value: "丁", wuxing: "火" },
    { value: "己", wuxing: "土" }
  ],
  未: [
    { value: "己", wuxing: "土" },
    { value: "丁", wuxing: "火" },
    { value: "乙", wuxing: "木" }
  ],
  申: [
    { value: "庚", wuxing: "金" },
    { value: "壬", wuxing: "水" },
    { value: "戊", wuxing: "土" }
  ],
  酉: [{ value: "辛", wuxing: "金" }],
  戌: [
    { value: "戊", wuxing: "土" },
    { value: "辛", wuxing: "金" },
    { value: "丁", wuxing: "火" }
  ],
  亥: [
    { value: "壬", wuxing: "水" },
    { value: "甲", wuxing: "土" }
  ]
};
const shiShenMap = {
  甲: {
    甲: "比肩",
    乙: "劫财",
    丙: "食神",
    丁: "伤官",
    戊: "偏财",
    己: "正财",
    庚: "七杀",
    辛: "正官",
    壬: "偏印",
    癸: "正印"
  },
  乙: {
    甲: "劫财",
    乙: "比肩",
    丙: "伤官",
    丁: "食神",
    戊: "正财",
    己: "偏财",
    庚: "正官",
    辛: "七杀",
    壬: "正印",
    癸: "偏印"
  },
  丙: {
    甲: "偏印",
    乙: "正印",
    丙: "比肩",
    丁: "劫财",
    戊: "食神",
    己: "伤官",
    庚: "偏财",
    辛: "正财",
    壬: "七杀",
    癸: "正官"
  },
  丁: {
    甲: "正印",
    乙: "偏印",
    丙: "劫财",
    丁: "比肩",
    戊: "伤官",
    己: "食神",
    庚: "正财",
    辛: "偏财",
    壬: "正官",
    癸: "七杀"
  },
  戊: {
    甲: "七杀",
    乙: "正官",
    丙: "偏印",
    丁: "正印",
    戊: "比肩",
    己: "劫财",
    庚: "食神",
    辛: "伤官",
    壬: "偏财",
    癸: "正财"
  },
  己: {
    甲: "正官",
    乙: "七杀",
    丙: "正印",
    丁: "偏印",
    戊: "劫财",
    己: "比肩",
    庚: "伤官",
    辛: "食神",
    壬: "正财",
    癸: "偏财"
  },
  庚: {
    甲: "偏财",
    乙: "正财",
    丙: "七杀",
    丁: "正官",
    戊: "偏印",
    己: "正印",
    庚: "比肩",
    辛: "劫财",
    壬: "食神",
    癸: "伤官"
  },
  辛: {
    甲: "正财",
    乙: "偏财",
    丙: "正官",
    丁: "七杀",
    戊: "正印",
    己: "偏印",
    庚: "劫财",
    辛: "比肩",
    壬: "伤官",
    癸: "食神"
  },
  壬: {
    甲: "食神",
    乙: "伤官",
    丙: "偏财",
    丁: "正财",
    戊: "七杀",
    己: "正官",
    庚: "偏印",
    辛: "正印",
    壬: "比肩",
    癸: "劫财"
  },
  癸: {
    甲: "伤官",
    乙: "食神",
    丙: "正财",
    丁: "偏财",
    戊: "正官",
    己: "七杀",
    庚: "正印",
    辛: "偏印",
    壬: "劫财",
    癸: "比肩"
  }
};
const xingYunMap = {
  甲: {
    亥: "长生",
    子: "沐浴",
    丑: "冠带",
    寅: "临官",
    卯: "帝旺",
    辰: "衰",
    巳: "病",
    午: "死",
    未: "墓",
    申: "绝",
    酉: "胎",
    戌: "养"
  },
  乙: {
    午: "长生",
    巳: "沐浴",
    辰: "冠带",
    卯: "临官",
    寅: "帝旺",
    丑: "衰",
    子: "病",
    亥: "死",
    戌: "墓",
    酉: "绝",
    申: "胎",
    未: "养"
  },
  丙: {
    寅: "长生",
    卯: "沐浴",
    辰: "冠带",
    巳: "临官",
    午: "帝旺",
    未: "衰",
    申: "病",
    酉: "死",
    戌: "墓",
    亥: "绝",
    子: "胎",
    丑: "养"
  },
  丁: {
    酉: "长生",
    申: "沐浴",
    未: "冠带",
    午: "临官",
    巳: "帝旺",
    辰: "衰",
    卯: "病",
    寅: "死",
    丑: "墓",
    子: "绝",
    亥: "胎",
    戌: "养"
  },
  戊: {
    寅: "长生",
    卯: "沐浴",
    辰: "冠带",
    巳: "临官",
    午: "帝旺",
    未: "衰",
    申: "病",
    酉: "死",
    戌: "墓",
    亥: "绝",
    子: "胎",
    丑: "养"
  },
  己: {
    酉: "长生",
    申: "沐浴",
    未: "冠带",
    午: "临官",
    巳: "帝旺",
    辰: "衰",
    卯: "病",
    寅: "死",
    丑: "墓",
    子: "绝",
    亥: "胎",
    戌: "养"
  },
  庚: {
    巳: "长生",
    午: "沐浴",
    未: "冠带",
    申: "临官",
    酉: "帝旺",
    戌: "衰",
    亥: "病",
    子: "死",
    丑: "墓",
    寅: "绝",
    卯: "胎",
    辰: "养"
  },
  辛: {
    子: "长生",
    亥: "沐浴",
    戌: "冠带",
    酉: "临官",
    申: "帝旺",
    未: "衰",
    午: "病",
    巳: "死",
    辰: "墓",
    卯: "绝",
    寅: "胎",
    丑: "养"
  },
  壬: {
    申: "长生",
    酉: "沐浴",
    戌: "冠带",
    亥: "临官",
    子: "帝旺",
    丑: "衰",
    寅: "病",
    卯: "死",
    辰: "墓",
    巳: "绝",
    午: "胎",
    未: "养"
  },
  癸: {
    卯: "长生",
    寅: "沐浴",
    丑: "冠带",
    子: "临官",
    亥: "帝旺",
    戌: "衰",
    酉: "病",
    申: "死",
    未: "墓",
    午: "绝",
    巳: "胎",
    辰: "养"
  }
};
const kongWangMap = {
  甲: {
    子: "戌亥",
    戌: "申酉",
    申: "午未",
    午: "辰巳",
    辰: "寅卯",
    寅: "子丑"
  },
  乙: {
    丑: "戌亥",
    亥: "申酉",
    酉: "午未",
    未: "辰巳",
    巳: "寅卯",
    卯: "子丑"
  },
  丙: {
    寅: "戌亥",
    子: "申酉",
    戌: "午未",
    申: "辰巳",
    午: "寅卯",
    辰: "子丑"
  },
  丁: {
    卯: "戌亥",
    丑: "申酉",
    亥: "午未",
    酉: "辰巳",
    未: "寅卯",
    巳: "子丑"
  },
  戊: {
    辰: "戌亥",
    寅: "申酉",
    子: "午未",
    戌: "辰巳",
    申: "寅卯",
    午: "子丑"
  },
  己: {
    巳: "戌亥",
    卯: "申酉",
    丑: "午未",
    亥: "辰巳",
    酉: "寅卯",
    未: "子丑"
  },
  庚: {
    午: "戌亥",
    辰: "申酉",
    寅: "午未",
    子: "辰巳",
    戌: "寅卯",
    申: "子丑"
  },
  辛: {
    未: "戌亥",
    巳: "申酉",
    卯: "午未",
    丑: "辰巳",
    亥: "寅卯",
    酉: "子丑"
  },
  壬: {
    申: "戌亥",
    午: "申酉",
    辰: "午未",
    寅: "辰巳",
    子: "寅卯",
    戌: "子丑"
  },
  癸: {
    酉: "戌亥",
    未: "申酉",
    巳: "午未",
    卯: "辰巳",
    丑: "寅卯",
    亥: "子丑"
  }
};
const naYinMap = {
  甲子: "海中金",
  乙丑: "海中金",
  丙寅: "炉中火",
  丁卯: "炉中火",
  戊辰: "大林木",
  己巳: "大林木",
  庚午: "路旁土",
  辛未: "路旁土",
  壬申: "剑锋金",
  癸酉: "剑锋金",
  甲戌: "山头火",
  乙亥: "山头火",
  丙子: "涧下水",
  丁丑: "涧下水",
  戊寅: "城头土",
  己卯: "城头土",
  庚辰: "白蜡金",
  辛巳: "白蜡金",
  壬午: "杨柳木",
  癸未: "杨柳木",
  甲申: "泉中水",
  乙酉: "泉中水",
  丙戌: "屋上土",
  丁亥: "屋上土",
  戊子: "霹雳火",
  己丑: "霹雳火",
  庚寅: "松柏木",
  辛卯: "松柏木",
  壬辰: "长流水",
  癸巳: "长流水",
  甲午: "砂中金",
  乙未: "砂中金",
  丙申: "山下火",
  丁酉: "山下火",
  戊戌: "平地木",
  己亥: "平地木",
  庚子: "壁上土",
  辛丑: "壁上土",
  壬寅: "金箔金",
  癸卯: "金箔金",
  甲辰: "覆灯火",
  乙巳: "覆灯火",
  丙午: "天河水",
  丁未: "天河水",
  戊申: "大驿土",
  己酉: "大驿土",
  庚戌: "钗钏金",
  辛亥: "钗钏金",
  壬子: "桑柘木",
  癸丑: "桑柘木",
  甲寅: "大溪水",
  乙卯: "大溪水",
  丙辰: "沙中土",
  丁巳: "沙中土",
  戊午: "天上火",
  己未: "天上火",
  庚申: "石榴木",
  辛酉: "石榴木",
  壬戌: "大海水",
  癸亥: "大海水"
};
function getYearZhu(year) {
  const baseYear = 1924;
  let offset = year - baseYear;
  if (offset < 0) {
    offset = offset % 60;
    if (offset < 0)
      offset += 60;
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
    wuxingZhi: zhiWuxing[zhi]
  };
}
function getLunarMonth(year, month, day) {
  if (month === 1) {
    return day >= 5 ? 1 : 12;
  } else if (month === 2) {
    return day >= 4 ? 1 : 12;
  } else if (month === 3) {
    return day >= 5 ? 2 : 1;
  } else if (month === 4) {
    return day >= 5 ? 3 : 2;
  } else if (month === 5) {
    return day >= 5 ? 4 : 3;
  } else if (month === 6) {
    return day >= 5 ? 5 : 4;
  } else if (month === 7) {
    return day >= 7 ? 6 : 5;
  } else if (month === 8) {
    return day >= 7 ? 7 : 6;
  } else if (month === 9) {
    return day >= 7 ? 8 : 7;
  } else if (month === 10) {
    return day >= 8 ? 9 : 8;
  } else if (month === 11) {
    return day >= 7 ? 10 : 9;
  } else if (month === 12) {
    return day >= 7 ? 11 : 10;
  }
  return 1;
}
function getMonthZhu(year, month, day) {
  const lunarMonth = getLunarMonth(year, month, day);
  const zhi = monthZhiMap[lunarMonth] || "寅";
  const yearGan = getYearZhu(year).gan;
  const yearGanIndex = tianGan.indexOf(yearGan);
  const monthGanStart = {
    0: 2,
    // 甲年 -> 丙（索引2）
    5: 2,
    // 己年 -> 丙（索引2）
    1: 4,
    // 乙年 -> 戊（索引4）
    6: 4,
    // 庚年 -> 戊（索引4）
    2: 6,
    // 丙年 -> 庚（索引6）
    7: 6,
    // 辛年 -> 庚（索引6）
    3: 8,
    // 丁年 -> 壬（索引8）
    8: 8,
    // 壬年 -> 壬（索引8）
    4: 0,
    // 戊年 -> 甲（索引0）
    9: 0
    // 癸年 -> 甲（索引0）
  };
  const startGanIndex = monthGanStart[yearGanIndex % 10];
  const monthGanIndex = (startGanIndex + lunarMonth - 1) % 10;
  const gan = tianGan[monthGanIndex];
  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi]
  };
}
function getDayZhu(year, month, day) {
  const baseUTC = Date.UTC(1997, 5, 9);
  const targetUTC = Date.UTC(year, month - 1, day);
  const daysDiff = Math.floor((targetUTC - baseUTC) / (1e3 * 60 * 60 * 24));
  const baseGanOffset = 8;
  const baseZhiOffset = 6;
  let offset = daysDiff;
  if (offset < 0) {
    offset = offset % 60;
    if (offset < 0)
      offset += 60;
  } else {
    offset = offset % 60;
  }
  let ganIndex = (baseGanOffset + offset) % 10;
  let zhiIndex = (baseZhiOffset + offset) % 12;
  if (ganIndex < 0)
    ganIndex += 10;
  if (zhiIndex < 0)
    zhiIndex += 12;
  const gan = tianGan[ganIndex];
  const zhi = diZhi[zhiIndex];
  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi]
  };
}
function getHourZhu(year, month, day, hour) {
  const zhi = hourZhiMap[hour] || "子";
  const dayZhu = getDayZhu(year, month, day);
  const dayGanIndex = tianGan.indexOf(dayZhu.gan);
  const hourGanStart = {
    0: 0,
    // 甲日 -> 子时为甲（索引0）
    5: 0,
    // 己日 -> 子时为甲（索引0）
    1: 2,
    // 乙日 -> 子时为丙（索引2）
    6: 2,
    // 庚日 -> 子时为丙（索引2）
    2: 4,
    // 丙日 -> 子时为戊（索引4）
    7: 4,
    // 辛日 -> 子时为戊（索引4）
    3: 6,
    // 丁日 -> 子时为庚（索引6）
    8: 6,
    // 壬日 -> 子时为庚（索引6）
    4: 8,
    // 戊日 -> 子时为壬（索引8）
    9: 8
    // 癸日 -> 子时为壬（索引8）
  };
  const startGanIndex = hourGanStart[dayGanIndex % 10];
  const zhiIndex = diZhi.indexOf(zhi);
  const hourGanIndex = (startGanIndex + zhiIndex) % 10;
  const gan = tianGan[hourGanIndex];
  return {
    gan,
    zhi,
    wuxingGan: ganWuxing[gan],
    wuxingZhi: zhiWuxing[zhi]
  };
}
function getShiShen(dayGan, gan) {
  var _a;
  return ((_a = shiShenMap[dayGan]) == null ? void 0 : _a[gan]) || "";
}
function getCangGan(zhi) {
  return zhiCangGan[zhi] || [];
}
function getXingYun(gan, zhi) {
  var _a;
  return ((_a = xingYunMap[gan]) == null ? void 0 : _a[zhi]) || "";
}
function getKongWang(gan, zhi) {
  var _a;
  return ((_a = kongWangMap[gan]) == null ? void 0 : _a[zhi]) || "";
}
function getNaYin(gan, zhi) {
  return naYinMap[`${gan}${zhi}`] || "";
}
function getShenSha(pos, pillar, all) {
  var _a;
  const list = [];
  const { gan: g, zhi: z } = pillar;
  const { gan: dg, zhi: dz } = all.day;
  const { gan: yg, zhi: yz } = all.year;
  const { gan: mg, zhi: mz } = all.month;
  const { gan: hg, zhi: hz } = all.hour;
  const gz = g + z;
  const zhis = [
    "子",
    "丑",
    "寅",
    "卯",
    "辰",
    "巳",
    "午",
    "未",
    "申",
    "酉",
    "戌",
    "亥"
  ];
  const mIdx = zhis.indexOf(mz);
  const yIdx = zhis.indexOf(yz);
  const dqMap = [
    "寅",
    "卯",
    "申",
    "丑",
    "戌",
    "酉",
    "巳",
    "亥",
    "午",
    "未",
    "亥",
    "子"
  ];
  if (pos === "hour" && dqMap[mIdx] === z)
    list.push("断桥关");
  if (pos === "hour") {
    const nianJu = {
      子: "水",
      辰: "水",
      申: "水",
      丑: "金",
      巳: "金",
      酉: "金",
      寅: "火",
      午: "火",
      戌: "火",
      卯: "木",
      未: "木",
      亥: "木"
    };
    const dmJu = { 水: "巳", 金: "寅", 火: "辰", 木: "未" };
    if (dmJu[nianJu[yz]] === z)
      list.push("短命关");
  }
  if (pos === "hour") {
    if (["甲", "乙"].includes(dg) && ["午", "未"].includes(z))
      list.push("断肠关");
    if (["丙", "丁"].includes(dg) && ["辰", "巳"].includes(z))
      list.push("断肠关");
    if (["庚", "辛"].includes(dg) && z === "寅")
      list.push("断肠关");
    if (["壬", "癸"].includes(dg) && z === "丑")
      list.push("断肠关");
  }
  if (pos === "hour") {
    const br1 = ["子", "午", "卯", "酉"], br1_s = ["寅", "申", "巳", "亥"];
    const br2 = ["寅", "申", "巳", "亥"], br2_s = ["辰", "戌", "丑", "未"];
    const br3 = ["辰", "戌", "丑", "未"], br3_s = ["子", "午", "卯", "酉"];
    if (br1.includes(mz) && br1_s.includes(z))
      list.push("百日关");
    if (br2.includes(mz) && br2_s.includes(z))
      list.push("百日关");
    if (br3.includes(mz) && br3_s.includes(z))
      list.push("百日关");
  }
  if (zhis[(yIdx - 1 + 12) % 12] === z)
    list.push("病符煞");
  const baZhuan = [
    "甲寅",
    "乙卯",
    "丁未",
    "戊戌",
    "己未",
    "庚申",
    "辛酉",
    "癸丑"
  ];
  if (pos === "day" && baZhuan.includes(gz))
    list.push("八专");
  if (pos === "month" && gz === yg + yz)
    list.push("冲天杀");
  if (pos === "hour" && gz === dg + dz)
    list.push("冲天杀");
  const cgMap = {
    甲: "庚寅",
    乙: "辛卯",
    丙: "乙巳",
    丁: "戊午",
    戊: "丁巳",
    己: "庚午",
    庚: "壬申",
    辛: "癸酉",
    壬: "癸亥",
    癸: "壬戌"
  };
  if (cgMap[dg] === gz || cgMap[yg] === gz)
    list.push("词馆");
  if (zhis[(yIdx - 2 + 12) % 12] === z)
    list.push("吊客");
  const haiCount = [
    all.year.zhi,
    all.month.zhi,
    all.day.zhi,
    all.hour.zhi
  ].filter((x) => x === "亥").length;
  if (haiCount >= 2 && z === "亥")
    list.push("登明足艳");
  if (dg === "乙" && z === "丑")
    list.push("斗牛煞");
  const gyMap = {
    甲: "戌",
    乙: "亥",
    丙: "丑",
    丁: "寅",
    戊: "丑",
    己: "寅",
    庚: "辰",
    辛: "巳",
    壬: "未",
    癸: "申"
  };
  if (gyMap[dg] === z || gyMap[yg] === z)
    list.push("国印贵人");
  const isYangNan = ["甲", "丙", "戊", "庚", "壬"].includes(yg);
  const gouIdx = isYangNan ? (yIdx + 3) % 12 : (yIdx - 3 + 12) % 12;
  const jiaoIdx = isYangNan ? (yIdx - 3 + 12) % 12 : (yIdx + 3) % 12;
  if (zhis[gouIdx] === z)
    list.push("勾神");
  if (zhis[jiaoIdx] === z)
    list.push("绞神");
  if (zhis[(22 - yIdx) % 12] === z)
    list.push("红鸾");
  if (zhis[(22 - yIdx + 6) % 12] === z)
    list.push("天喜");
  const hyMap = {
    甲: "午",
    乙: "申",
    丙: "寅",
    丁: "未",
    戊: "辰",
    己: "辰",
    庚: "申",
    辛: "酉",
    壬: "子",
    癸: "戌"
  };
  if (hyMap[dg] === z || hyMap[yg] === z)
    list.push("红艳");
  const hgJu = {
    寅: "戌",
    午: "戌",
    戌: "戌",
    亥: "未",
    卯: "未",
    未: "未",
    申: "辰",
    子: "辰",
    辰: "辰",
    巳: "丑",
    酉: "丑",
    丑: "丑"
  };
  if (hgJu[yz] === z || hgJu[dz] === z)
    list.push("华盖");
  const jyMap = {
    甲: "辰",
    乙: "巳",
    丙: "未",
    丁: "申",
    戊: "未",
    己: "申",
    庚: "戌",
    辛: "亥",
    壬: "丑",
    癸: "寅"
  };
  if (jyMap[dg] === z)
    list.push("金舆");
  const jsJu = {
    申: "巳",
    子: "巳",
    辰: "巳",
    亥: "申",
    卯: "申",
    未: "申",
    寅: "亥",
    午: "亥",
    戌: "亥",
    巳: "寅",
    酉: "寅",
    丑: "寅"
  };
  if (jsJu[yz] === z || jsJu[dz] === z)
    list.push("劫煞");
  if (pos === "hour") {
    if ([0, 1, 2].includes(mIdx) && ["亥", "子"].includes(z))
      list.push("急脚关");
    if ([3, 4, 5].includes(mIdx) && ["卯", "未"].includes(z))
      list.push("急脚关");
    if ([6, 7, 8].includes(mIdx) && ["寅", "戌"].includes(z))
      list.push("急脚关");
    if ([9, 10, 11].includes(mIdx) && ["丑", "辰"].includes(z))
      list.push("急脚关");
  }
  const jiuChouDays = [
    "丁酉",
    "戊子",
    "戊午",
    "己卯",
    "己酉",
    "辛卯",
    "辛酉",
    "壬子",
    "壬午"
  ];
  if (pos === "day" && jiuChouDays.includes(gz))
    list.push("九丑日");
  const season = Math.floor(mIdx / 3);
  if (pos === "hour") {
    const arrows = [
      ["酉", "戌", "辰"],
      ["未", "卯", "子"],
      ["寅", "午", "丑"],
      ["亥", "申", "巳"]
    ];
    if (arrows[season].includes(hz)) {
      const chongMap = {
        酉: "卯",
        戌: "辰",
        辰: "戌",
        未: "丑",
        卯: "酉",
        子: "午",
        寅: "申",
        午: "子",
        丑: "未",
        亥: "巳",
        申: "寅",
        巳: "亥"
      };
      if (chongMap[z] === dz)
        list.push("将军箭(真箭)");
      else
        list.push("将军箭(有箭无弓)");
    }
  }
  const jinShen = ["甲子", "甲午", "己酉", "己卯"];
  const tuiShen = ["壬辰", "壬戌", "丁丑", "丁未"];
  if (pos === "day") {
    if (jinShen.includes(gz))
      list.push("进神");
    if (tuiShen.includes(gz))
      list.push("退神");
  }
  const kuiGang = ["壬辰", "庚戌", "庚辰", "戊戌"];
  if (pos === "day" && kuiGang.includes(gz))
    list.push("魁罡贵人");
  const xunKong = getXunKong(dg, dz);
  if (xunKong.includes(z))
    list.push("空亡");
  const leiTingMap = [
    "子",
    "寅",
    "寅",
    "辰",
    "辰",
    "午",
    "午",
    "申",
    "申",
    "戌",
    "戌",
    "子"
  ];
  if (leiTingMap[mIdx] === z)
    list.push("雷霆煞");
  const leiGuan = {
    甲: "丑",
    乙: "午",
    丙: "子",
    丁: "子",
    戊: "戌",
    己: "戌",
    庚: "亥",
    辛: "寅",
    壬: "酉",
    癸: "亥"
  };
  if (pos === "hour" && leiGuan[dg] === z)
    list.push("雷公关");
  const liuEJu = {
    申: "卯",
    子: "卯",
    辰: "卯",
    寅: "酉",
    午: "酉",
    戌: "酉",
    亥: "午",
    卯: "午",
    未: "午",
    巳: "子",
    酉: "子",
    丑: "子"
  };
  if (liuEJu[yz] === z)
    list.push("六厄");
  const luMap = {
    甲: "寅",
    乙: "卯",
    丙: "巳",
    丁: "午",
    戊: "巳",
    己: "午",
    庚: "申",
    辛: "酉",
    壬: "亥",
    癸: "子"
  };
  if (luMap[dg] === z)
    list.push("禄神");
  const liuXia = {
    甲: "酉",
    乙: "戌",
    丙: "未",
    丁: "申",
    戊: "巳",
    己: "午",
    庚: "辰",
    辛: "卯",
    壬: "亥",
    癸: "寅"
  };
  if (pos === "hour" && liuXia[yg] === z)
    list.push("流霞");
  const luoJing = {
    甲: "巳",
    己: "巳",
    乙: "卯",
    庚: "卯",
    丙: "申",
    辛: "申",
    丁: "戌",
    壬: "戌",
    戊: "卯",
    癸: "卯"
  };
  if (pos === "hour" && luoJing[dg] === z)
    list.push("落井关");
  if (pos === "day") {
    const tianSao = {
      甲: "未",
      癸: "未",
      乙: "壬",
      丁: "壬",
      丙: "巳",
      丁: "辰",
      庚: "辰",
      戊: "卯",
      己: "卯",
      己: "寅",
      戊: "寅",
      庚: "丑",
      丁: "丑",
      辛: "子",
      丙: "子",
      壬: "亥",
      乙: "亥",
      癸: "戌",
      甲: "戌"
    };
    if (tianSao[dg] === z)
      list.push("天扫星");
  }
  if (["甲", "丙", "丁", "戊", "壬"].includes(g))
    list.push("平头煞");
  if (zhis[(yIdx - 3 + 12) % 12] === z)
    list.push("披麻");
  const poMap = {
    卯: "午",
    午: "卯",
    丑: "辰",
    辰: "丑",
    子: "酉",
    酉: "子",
    未: "戌",
    戌: "未"
  };
  if (poMap[z] && (z === dz || z === yz))
    list.push("破杀");
  if (pos === "hour") {
    if (["甲", "乙", "丙", "丁"].includes(dg) && ["申", "子", "辰"].includes(z))
      list.push("取命关");
    if (["戊", "己", "庚"].includes(dg) && ["亥", "卯", "未"].includes(z))
      list.push("取命关");
    if (["辛", "壬", "癸"].includes(dg) && ["寅", "午", "戌"].includes(z))
      list.push("取命关");
  }
  if (pos === "day" && ["丁酉", "丁亥", "癸卯", "癸巳"].includes(gz))
    list.push("日贵");
  const shiEDays = [
    "甲辰",
    "乙巳",
    "丙申",
    "丁亥",
    "戊戌",
    "己丑",
    "庚辰",
    "辛巳",
    "壬申",
    "癸亥"
  ];
  if (pos === "day" && shiEDays.includes(gz))
    list.push("十恶大败");
  const siFei = [
    ["庚申", "辛酉"],
    ["壬子", "癸亥"],
    ["甲寅", "乙卯"],
    ["丙午", "丁巳"]
  ];
  if (pos === "day" && siFei[season].includes(gz))
    list.push("四废");
  const siZhuGuan = [
    "巳",
    "辰",
    "卯",
    "寅",
    "丑",
    "子",
    "亥",
    "戌",
    "酉",
    "申",
    "未",
    "午"
  ];
  if (pos === "hour" && siZhuGuan[mIdx] === z)
    list.push("四柱关");
  const tangHuo = {
    子: "午",
    午: "午",
    卯: "午",
    酉: "午",
    寅: "寅",
    申: "寅",
    巳: "寅",
    亥: "寅",
    辰: "未",
    戌: "未",
    丑: "未",
    未: "未"
  };
  if (pos === "hour" && tangHuo[dz] === z)
    list.push("汤火关");
  const tieSuo = [
    ["寅"],
    ["巳"],
    [],
    ["丑"],
    [],
    [],
    [],
    [],
    ["戌"],
    [],
    [],
    []
  ];
  if (tieSuo[season] && (z === dz || z === hz))
    list.push("铁锁关");
  const tianDiZhuan = {
    春: ["乙卯", "辛卯"],
    夏: ["丙午", "戊午"],
    秋: ["辛酉", "癸酉"],
    冬: ["壬子", "丙子"]
  };
  const seasonName = ["春", "夏", "秋", "冬"][Math.floor(mIdx / 3)];
  if (pos === "day" && ((_a = tianDiZhuan[seasonName]) == null ? void 0 : _a.includes(gz)))
    list.push("天地转杀");
  const tianChu = {
    甲: "巳",
    乙: "午",
    丙: "子",
    丁: "巳",
    戊: "午",
    己: "申",
    庚: "寅",
    辛: "卯",
    壬: "酉",
    癸: "亥"
  };
  if (tianChu[dg] === z)
    list.push("天厨贵人");
  const tianEr = [
    "戌",
    "亥",
    "子",
    "丑",
    "寅",
    "卯",
    "辰",
    "巳",
    "午",
    "未",
    "申",
    "酉"
  ];
  if (pos === "day" && tianEr[mIdx] === z)
    list.push("天耳煞");
  if (["戊", "己"].includes(dg) || ["戊", "己"].includes(yg)) {
    if (z === "戌" || z === "亥")
      list.push("天罗");
    if (z === "辰" || z === "巳")
      list.push("地网");
  }
  const tianShe = { 春: "戊寅", 夏: "甲午", 秋: "戊申", 冬: "甲子" };
  if (pos === "day" && tianShe[seasonName] === gz)
    list.push("天赦");
  if (zhis[(mIdx - 1 + 12) % 12] === z)
    list.push("天医");
  const wenChang = {
    甲: "巳",
    乙: "午",
    丙: "申",
    丁: "酉",
    戊: "申",
    己: "酉",
    庚: "亥",
    辛: "子",
    壬: "寅",
    癸: "卯"
  };
  if (wenChang[dg] === z)
    list.push("文昌贵人");
  const taoHuaJu = {
    寅: "卯",
    午: "卯",
    戌: "卯",
    巳: "午",
    酉: "午",
    丑: "午",
    申: "酉",
    子: "酉",
    辰: "酉",
    亥: "子",
    卯: "子",
    未: "子"
  };
  if (taoHuaJu[yz] === z || taoHuaJu[dz] === z)
    list.push("桃花(咸池)");
  const xueRenMap = [
    "戌",
    "酉",
    "申",
    "未",
    "午",
    "巳",
    "辰",
    "卯",
    "寅",
    "丑",
    "子",
    "亥"
  ];
  if (xueRenMap[mIdx] === z)
    list.push("血刃");
  const yangRenMap = {
    甲: "卯",
    乙: "寅",
    丙: "午",
    丁: "巳",
    戊: "午",
    己: "巳",
    庚: "酉",
    辛: "申",
    壬: "子",
    癸: "亥"
  };
  if (yangRenMap[dg] === z)
    list.push("羊刃");
  const yiMaJu = {
    申: "寅",
    子: "寅",
    辰: "寅",
    寅: "申",
    午: "申",
    戌: "申",
    巳: "亥",
    酉: "亥",
    丑: "亥",
    亥: "巳",
    卯: "巳",
    未: "巳"
  };
  if (yiMaJu[yz] === z || yiMaJu[dz] === z)
    list.push("驿马");
  if (["甲", "辛", "卯", "午", "申"].some((char) => gz.includes(char)))
    list.push("悬针");
  const yyccDays = [
    "丙子",
    "丁丑",
    "戊寅",
    "辛卯",
    "壬辰",
    "癸巳",
    "丙午",
    "丁未",
    "戊申",
    "辛酉",
    "壬戌",
    "癸亥"
  ];
  if (pos === "day" && yyccDays.includes(gz))
    list.push("阴阳差错");
  const isYangYear = ["甲", "丙", "戊", "庚", "壬"].includes(yg);
  const yuanChenIdx = isYangYear ? (yIdx + 5) % 12 : (yIdx - 5 + 12) % 12;
  if (zhis[yuanChenIdx] === z)
    list.push("元辰");
  const zhaiHuo = [
    "巳",
    "卯",
    "申",
    "戌",
    "辰",
    "午",
    "子",
    "寅",
    "酉",
    "亥",
    "未",
    "丑"
  ];
  if (pos === "hour" && zhaiHuo[mIdx] === z)
    list.push("宅火煞");
  const zaiShaJu = {
    申: "午",
    子: "午",
    辰: "午",
    寅: "子",
    午: "子",
    戌: "子",
    巳: "卯",
    酉: "卯",
    丑: "卯",
    亥: "酉",
    卯: "酉",
    未: "酉"
  };
  if (zaiShaJu[yz] === z || zaiShaJu[dz] === z)
    list.push("灾煞");
  return [...new Set(list)];
}
function getXunKong(g, z) {
  const gans = "甲乙丙丁戊己庚辛壬癸";
  const zhis = "子丑寅卯辰巳午未申酉戌亥";
  let offset = gans.indexOf(g);
  let startZhiIdx = (zhis.indexOf(z) - offset + 12) % 12;
  return [zhis[(startZhiIdx + 10) % 12], zhis[(startZhiIdx + 11) % 12]];
}
function paiPan(birthDate, birthTime, gender, birthPlace) {
  const [year, month, day] = birthDate.split("-").map(Number);
  const [hour, minute] = birthTime.split(":").map(Number);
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
      xingYun: getXingYun(dayGan, yearZhu.zhi),
      // 星运 日干在年支的星运
      ziZuo: getXingYun(yearZhu.gan, yearZhu.zhi),
      // 自坐 年干在年支的星运
      kongWang: getKongWang(yearZhu.gan, yearZhu.zhi),
      naYin: getNaYin(yearZhu.gan, yearZhu.zhi),
      shenSha: getShenSha("year", yearZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu
      })
    },
    month: {
      ...monthZhu,
      cangGan: getCangGan(monthZhu.zhi),
      shiShen: getShiShen(dayGan, monthZhu.gan),
      xingYun: getXingYun(dayGan, monthZhu.zhi),
      ziZuo: getXingYun(monthZhu.gan, monthZhu.zhi),
      kongWang: getKongWang(monthZhu.gan, monthZhu.zhi),
      naYin: getNaYin(monthZhu.gan, monthZhu.zhi),
      shenSha: getShenSha("month", monthZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu
      })
    },
    day: {
      ...dayZhu,
      cangGan: getCangGan(dayZhu.zhi),
      shiShen: "元" + (gender === "male" ? "男" : "女"),
      // 日主
      xingYun: getXingYun(dayGan, dayZhu.zhi),
      ziZuo: getXingYun(dayZhu.gan, dayZhu.zhi),
      kongWang: getKongWang(dayZhu.gan, dayZhu.zhi),
      naYin: getNaYin(dayZhu.gan, dayZhu.zhi),
      shenSha: getShenSha("day", dayZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu
      })
    },
    hour: {
      ...hourZhu,
      cangGan: getCangGan(hourZhu.zhi),
      shiShen: getShiShen(dayGan, hourZhu.gan),
      xingYun: getXingYun(dayGan, hourZhu.zhi),
      ziZuo: getXingYun(hourZhu.gan, hourZhu.zhi),
      kongWang: getKongWang(hourZhu.gan, hourZhu.zhi),
      naYin: getNaYin(hourZhu.gan, hourZhu.zhi),
      shenSha: getShenSha("hour", hourZhu, {
        year: yearZhu,
        month: monthZhu,
        day: dayZhu,
        hour: hourZhu
      })
    },
    gender,
    birthPlace,
    birthDate: `${year}年${month}月${day}日`,
    birthTime: `${hour}时${minute}分`,
    dayGan,
    dayZhi
  };
  return result;
}
exports.getShiShen = getShiShen;
exports.paiPan = paiPan;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/bazi.js.map
