"use strict";
const common_vendor = require("../common/vendor.js");
const QIYI = ["戊", "己", "庚", "辛", "壬", "癸", "丁", "丙", "乙"];
const JIU_XING_MAP = {
  1: "蓬",
  8: "任",
  3: "冲",
  4: "辅",
  9: "英",
  2: "芮",
  7: "柱",
  6: "心"
};
const BA_MEN_MAP = {
  1: "休",
  8: "生",
  3: "伤",
  4: "杜",
  9: "景",
  2: "死",
  7: "惊",
  6: "开"
};
const BA_SHEN_LIST = [
  "值符",
  "腾蛇",
  "太阴",
  "六合",
  "白虎",
  "玄武",
  "九地",
  "九天"
];
const DOOR_ORIGINAL = {
  休: 1,
  生: 8,
  伤: 3,
  杜: 4,
  景: 9,
  死: 2,
  惊: 7,
  开: 6
};
function paiPanQimen(dateStr, timeStr, type) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);
  const solar = common_vendor.lunarJavascript.Solar.fromYmdHms(y, m, d, hh, mm, 0);
  const lunar = solar.getLunar();
  const jieqi = lunar.getJieQi() || lunar.getPrevJieQi().getName() + lunar.getPrevJieQi().getSolar().toYmdHms().substring(0, 16) + "~" + lunar.getNextJieQi().getName() + lunar.getNextJieQi().getSolar().toYmdHms().substring(0, 16);
  const gzYear = lunar.getYearInGanZhi();
  const gzMonth = lunar.getMonthInGanZhi();
  const gzDay = lunar.getDayInGanZhi();
  const gzHour = lunar.getTimeInGanZhi();
  const hourGan = gzHour.slice(0, 1);
  const xunShou = common_vendor.lunarJavascript.LunarUtil.getXun(gzHour);
  const xunShouQiYi = {
    甲子: "戊",
    甲戌: "己",
    甲申: "庚",
    甲午: "辛",
    甲辰: "壬",
    甲寅: "癸"
  }[xunShou];
  const { isYang, juNum } = type === "chai" ? getZhiRunJu(lunar) : type === "zhi" ? getZhiRunJu(lunar) : getDaoistJu(lunar);
  common_vendor.index.__f__("log", "at utils/qimen.js:85", isYang, juNum);
  const diPan = {};
  for (let i = 0; i < 9; i++) {
    let pos = isYang ? (Math.abs(juNum) + i - 1) % 9 + 1 : (Math.abs(juNum) - i + 8) % 9 + 1;
    diPan[pos] = QIYI[i];
  }
  const getFullDiPan = (num) => {
    if (num === 2)
      return diPan[2] + diPan[5];
    return diPan[num];
  };
  common_vendor.index.__f__("log", "at utils/qimen.js:99", "diPan", diPan);
  const xunShouPos = Number(
    Object.keys(diPan).find((k) => diPan[k] === xunShouQiYi)
  );
  const zhiFuXing = JIU_XING_MAP[xunShouPos === 5 ? 2 : xunShouPos];
  const zhiShiMen = BA_MEN_MAP[xunShouPos === 5 ? 2 : xunShouPos];
  let zhiFuMoveTo = Number(
    Object.keys(diPan).find(
      (k) => diPan[k] === (hourGan === "甲" ? xunShouQiYi : hourGan)
    )
  );
  if (zhiFuMoveTo === 5)
    zhiFuMoveTo = 2;
  const rotatedStars = {};
  const tianPan = {};
  const starPath = [1, 8, 3, 4, 9, 2, 7, 6];
  const starStartIndex = starPath.indexOf(xunShouPos === 5 ? 2 : xunShouPos);
  const starTargetIndex = starPath.indexOf(zhiFuMoveTo);
  const starOffset = (starTargetIndex - starStartIndex + 8) % 8;
  starPath.forEach((pos, i) => {
    const originPos = starPath[(i - starOffset + 8) % 8];
    const starName = JIU_XING_MAP[originPos];
    rotatedStars[pos] = JIU_XING_MAP[originPos];
    rotatedStars[pos] = starName;
    tianPan[pos] = getFullDiPan(originPos);
  });
  const hourIndex = common_vendor.lunarJavascript.LunarUtil.GAN.indexOf(hourGan);
  const xunIndex = common_vendor.lunarJavascript.LunarUtil.GAN.indexOf("甲");
  const timeDiff = hourIndex - xunIndex;
  let zhiShiMoveTo = xunShouPos;
  for (let i = 0; i < timeDiff; i++) {
    if (isYang)
      zhiShiMoveTo = zhiShiMoveTo === 9 ? 1 : zhiShiMoveTo + 1;
    else
      zhiShiMoveTo = zhiShiMoveTo === 1 ? 9 : zhiShiMoveTo - 1;
  }
  if (zhiShiMoveTo === 5)
    zhiShiMoveTo = isYang ? 8 : 2;
  const rotatedGates = {};
  const gatePath = [1, 8, 3, 4, 9, 2, 7, 6];
  const gateStartIndex = gatePath.indexOf(xunShouPos === 5 ? 2 : xunShouPos);
  const gateTargetIndex = gatePath.indexOf(zhiShiMoveTo);
  const gateOffset = (gateTargetIndex - gateStartIndex + 8) % 8;
  gatePath.forEach((pos, i) => {
    const originPos = gatePath[(i - gateOffset + 8) % 8];
    rotatedGates[pos] = BA_MEN_MAP[originPos];
  });
  const baShen = {};
  const targetShenIndex = starPath.indexOf(zhiFuMoveTo);
  starPath.forEach((pos, i) => {
    const sIndex = isYang ? (i - targetShenIndex + 8) % 8 : (targetShenIndex - i + 8) % 8;
    baShen[pos] = BA_SHEN_LIST[sIndex];
  });
  const maGong = getMaInfo(gzHour.slice(1)).gong;
  const maZhi = getMaInfo(gzHour.slice(1)).zhi;
  const xunKong = common_vendor.lunarJavascript.LunarUtil.getXunKong(gzHour);
  const anGan = {};
  [1, 2, 3, 4, 6, 7, 8, 9].forEach((pos) => {
    const currentDoor = rotatedGates[pos];
    const originPalace = DOOR_ORIGINAL[currentDoor];
    anGan[pos] = getFullDiPan(originPalace);
  });
  common_vendor.index.__f__("log", "at utils/qimen.js:182", anGan);
  const displayOrder = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  const jiugong = displayOrder.map((num) => {
    return {
      num,
      name: {
        1: "坎",
        2: "坤",
        3: "震",
        4: "巽",
        5: "中",
        6: "乾",
        7: "兑",
        8: "艮",
        9: "离"
      }[num],
      diPan: getFullDiPan(num),
      anGan: anGan[num],
      // 这是格外的干
      tianPan: tianPan[num] || (num === 5 ? "" : diPan[num]),
      xing: rotatedStars[num] || (num === 5 ? "禽" : ""),
      men: rotatedGates[num] || (num === 5 ? "中" : ""),
      shen: baShen[num] || "",
      isMa: maGong === num,
      isKong: xunKong.includes(
        {
          1: "子",
          2: "未",
          3: "卯",
          4: "巳",
          5: "",
          6: "亥",
          7: "酉",
          8: "寅",
          9: "午"
        }[num]
      ),
      bgText: `${getGongName(num)}/${num}`
    };
  });
  return {
    gzDay,
    gzHour,
    juText: `${isYang ? "阳" : "阴"}遁${Math.abs(juNum)}局`,
    jiugong,
    baseInfo: {
      jieqi,
      xunshou: xunShou + "【" + xunShouQiYi + "】",
      zhifu: zhiFuXing,
      zhishi: zhiShiMen,
      maxing: maZhi,
      kongwang: xunKong,
      nianzhu: gzYear,
      yuezhu: gzMonth,
      rizhu: gzDay,
      shizhu: gzHour
    }
  };
}
function getGongName(num) {
  return {
    1: "坎",
    2: "坤",
    3: "震",
    4: "巽",
    5: "中",
    6: "乾",
    7: "兑",
    8: "艮",
    9: "离"
  }[num];
}
function getMaInfo(_zhi) {
  let gong = null, zhi = null;
  if (["申", "子", "辰"].includes(_zhi))
    gong = 8, zhi = "寅";
  if (["寅", "午", "戌"].includes(_zhi))
    gong = 2, zhi = "申";
  if (["巳", "酉", "丑"].includes(_zhi))
    gong = 6, zhi = "亥";
  if (["亥", "卯", "未"].includes(_zhi))
    gong = 4, zhi = "巳";
  return { gong, zhi };
}
function isYangPeriod(jieQiName) {
  const yangJie = [
    "冬至",
    "小寒",
    "大寒",
    "立春",
    "雨水",
    "惊蛰",
    "春分",
    "清明",
    "谷雨",
    "立夏",
    "小满",
    "芒种"
  ];
  return yangJie.includes(jieQiName);
}
function getDaoistJu(lunar) {
  const zhiTable = [
    "",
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
  const yearZhiIndex = zhiTable.indexOf(lunar.getYearZhi());
  const month = lunar.getMonth();
  const day = lunar.getDay();
  const hourZhiIndex = zhiTable.indexOf(lunar.getTimeZhi());
  let juNum = (yearZhiIndex + month + day + hourZhiIndex) % 9;
  if (juNum === 0)
    juNum = 9;
  let jieQiName = lunar.getPrevJieQi().getName();
  const isYang = isYangPeriod(jieQiName);
  return {
    isYang,
    juNum,
    description: `${isYang ? "阳" : "阴"}遁${juNum}局`
  };
}
function getZhiRunJu(lunar) {
  const juMap = {
    冬至: [1, 7, 4],
    小寒: [2, 8, 5],
    大寒: [3, 9, 6],
    立春: [8, 5, 2],
    雨水: [9, 6, 3],
    惊蛰: [1, 4, 7],
    春分: [3, 9, 6],
    清明: [4, 1, 7],
    谷雨: [5, 2, 8],
    立夏: [4, 1, 7],
    小满: [5, 2, 8],
    芒种: [6, 3, 9],
    夏至: [9, 3, 6],
    小暑: [8, 2, 5],
    大暑: [7, 1, 4],
    立秋: [2, 5, 8],
    处暑: [1, 4, 7],
    白露: [9, 3, 6],
    秋分: [7, 1, 4],
    寒露: [6, 9, 3],
    霜降: [5, 8, 2],
    立冬: [6, 9, 3],
    小雪: [5, 8, 2],
    大雪: [4, 7, 1]
  };
  lunar.getDayInGanZhi();
  let dayXun = lunar.getDayXun();
  let fuTouZhi = dayXun.substring(1);
  let yuanIndex = 0;
  if (["寅", "申", "巳", "亥"].includes(fuTouZhi))
    yuanIndex = 1;
  else if (["辰", "戌", "丑", "未"].includes(fuTouZhi))
    yuanIndex = 2;
  let jieQiName = lunar.getPrevJieQi().getName();
  let isYang = isYangPeriod(jieQiName);
  let juNum = juMap[jieQiName][yuanIndex];
  return {
    isYang,
    juNum,
    method: "置闰法",
    yuan: ["上元", "中元", "下元"][yuanIndex]
  };
}
exports.paiPanQimen = paiPanQimen;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/qimen.js.map
