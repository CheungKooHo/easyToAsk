/**
 * 奇门遁甲排盘工具函数
 */
import { Solar, Lunar, LunarUtil } from 'lunar-javascript';

const QIYI = ['戊', '己', '庚', '辛', '壬', '癸', '丁', '丙', '乙'];
// 转盘法路径（坎艮震巽离坤兑乾）
const JIU_GONG_PATH = [1, 8, 3, 4, 9, 2, 7, 6];
const JIU_XING_MAP = {
  1: '蓬',
  8: '任',
  3: '冲',
  4: '辅',
  9: '英',
  2: '芮',
  7: '柱',
  6: '心',
};
const BA_MEN_MAP = {
  1: '休',
  8: '生',
  3: '伤',
  4: '杜',
  9: '景',
  2: '死',
  7: '惊',
  6: '开',
};
const BA_SHEN_LIST = [
  '值符',
  '腾蛇',
  '太阴',
  '六合',
  '白虎',
  '玄武',
  '九地',
  '九天',
];

export function paiPanQimen(dateStr, timeStr, type) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  const solar = Solar.fromYmdHms(y, m, d, hh, mm, 0);
  const lunar = solar.getLunar();
  const jieqi =
    lunar.getJieQi() ||
    lunar.getPrevJieQi().getName() +
      lunar.getPrevJieQi().getSolar().toYmdHms().substring(0, 16) +
      '~' +
      lunar.getNextJieQi().getName() +
      lunar.getNextJieQi().getSolar().toYmdHms().substring(0, 16);
  const gzYear = lunar.getYearInGanZhi(); // 年柱
  const gzMonth = lunar.getMonthInGanZhi(); // 月柱
  const gzDay = lunar.getDayInGanZhi(); // 日柱
  const gzHour = lunar.getTimeInGanZhi(); // 时柱
  const hourGan = gzHour.slice(0, 1);
  const xunShou = LunarUtil.getXun(gzHour);
  // 旬首对应的奇仪
  const xunShouQiYi = {
    甲子: '戊',
    甲戌: '己',
    甲申: '庚',
    甲午: '辛',
    甲辰: '壬',
    甲寅: '癸',
  }[xunShou];

  // 1. 定局
  const { isYang, juNum } =
    type === 'chai'
      ? getZhiRunJu(lunar)
      : type === 'zhi'
      ? getZhiRunJu(lunar)
      : getDaoistJu(lunar); // getDaoistJu getChaiBuJu getZhiRunJu
  console.log(isYang, juNum);
  // 2. 布地盘
  const diPan = {};
  for (let i = 0; i < 9; i++) {
    let pos = isYang
      ? ((Math.abs(juNum) + i - 1) % 9) + 1
      : ((Math.abs(juNum) - i + 8) % 9) + 1;
    diPan[pos] = QIYI[i];
  }
  console.log('diPan', diPan);

  // 3. 找值符星与值使门在地面哪个宫
  const xunShouPos = Number(
    Object.keys(diPan).find((k) => diPan[k] === xunShouQiYi)
  );
  const zhiFuXing = JIU_XING_MAP[xunShouPos === 5 ? 2 : xunShouPos]; // 寄坤二宫
  const zhiShiMen = BA_MEN_MAP[xunShouPos === 5 ? 2 : xunShouPos];

  // 4. 计算天盘值符落宫 (时干在地盘的位置)
  let zhiFuMoveTo = Number(
    Object.keys(diPan).find((k) => diPan[k] === hourGan)
  );
  if (hourGan === '甲')
    zhiFuMoveTo = Number(
      Object.keys(diPan).find((k) => diPan[k] === xunShouQiYi)
    );
  if (zhiFuMoveTo === 5) zhiFuMoveTo = 2; // 寄宫

  // 5. 排天盘、八门、八神 (旋转逻辑)
  const tianPan = {};
  const baShen = {};

  // 确定旋转起始位置
  const startIndex = JIU_GONG_PATH.indexOf(xunShouPos === 5 ? 2 : xunShouPos);
  const targetIndex = JIU_GONG_PATH.indexOf(zhiFuMoveTo);
  const offset = (targetIndex - startIndex + 8) % 8;

  JIU_GONG_PATH.forEach((pos, i) => {
    // 天盘星旋转
    const fromPos = JIU_GONG_PATH[(i - offset + 8) % 8];
    tianPan[pos] = diPan[fromPos];
    // 八神跟随
    baShen[pos] = isYang
      ? BA_SHEN_LIST[(i - targetIndex + 8) % 8]
      : BA_SHEN_LIST[(targetIndex - i + 8) % 8];
  });

  // 6. 马星与旬空
  const maGong = getMaInfo(gzHour.slice(1)).gong;
  const maZhi = getMaInfo(gzHour.slice(1)).zhi;
  const xunKong = LunarUtil.getXunKong(gzHour);
  // 7. 返回完整九宫数据
  const displayOrder = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  const jiugong = displayOrder.map((num) => ({
    num,
    name: {
      1: '坎',
      2: '坤',
      3: '震',
      4: '巽',
      5: '中',
      6: '乾',
      7: '兑',
      8: '艮',
      9: '离',
    }[num],
    diPan: diPan[num],
    tianPan: tianPan[num] || (num === 5 ? '' : diPan[num]),
    xing: JIU_XING_MAP[num] || '',
    men: BA_MEN_MAP[num] || '中',
    shen: baShen[num] || '',
    isMa: maGong === num,
    isKong: xunKong.includes(
      {
        1: '子',
        2: '未',
        3: '卯',
        4: '巳',
        5: '',
        6: '亥',
        7: '酉',
        8: '寅',
        9: '午',
      }[num]
    ),
    bgText: `${
      {
        1: '坎',
        2: '坤',
        3: '震',
        4: '巽',
        5: '中',
        6: '乾',
        7: '兑',
        8: '艮',
        9: '离',
      }[num]
    }/${num}`,
  }));

  return {
    gzDay,
    gzHour,
    juText: `${isYang ? '阳' : '阴'}遁${Math.abs(juNum)}局`,
    jiugong,
    baseInfo: {
      jieqi: jieqi,
      xunshou: xunShou + '【' + xunShouQiYi + '】',
      zhifu: zhiFuXing,
      zhishi: zhiShiMen,
      maxing: maZhi,
      kongwang: xunKong,
      nianzhu: gzYear,
      yuezhu: gzMonth,
      rizhu: gzDay,
      shizhu: gzHour,
    },
  };
}

function getMaInfo(_zhi) {
  let gong = null,
    zhi = null;
  if (['申', '子', '辰'].includes(_zhi)) (gong = 8), (zhi = '寅'); // 寅 艮
  if (['寅', '午', '戌'].includes(_zhi)) (gong = 2), (zhi = '申'); // 申 坤
  if (['巳', '酉', '丑'].includes(_zhi)) (gong = 6), (zhi = '亥'); // 亥 乾
  if (['亥', '卯', '未'].includes(_zhi)) (gong = 4), (zhi = '巳'); // 巳 巽
  return { gong, zhi };
}

/**
 * 精准判断阴阳遁（冬至后阳遁, 夏至后阴遁）
 */
function isYangPeriod(jieQiName) {
  // 只要最近的节气是冬至及之后的，就是阳遁
  const yangJie = [
    '冬至',
    '小寒',
    '大寒',
    '立春',
    '雨水',
    '惊蛰',
    '春分',
    '清明',
    '谷雨',
    '立夏',
    '小满',
    '芒种',
  ];
  return yangJie.includes(jieQiName);
}
/**
 * 道家阴盘奇门起局算法核心转换
 */
function getDaoistJu(lunar) {
  // 1. 获取年支索引 (1-12)
  // getYearZhi() 返回 "巳"，通过地支表找到索引
  const zhiTable = [
    '',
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
  const yearZhiIndex = zhiTable.indexOf(lunar.getYearZhi());

  // 2. 获取农历月、日 (直接是数字)
  const month = lunar.getMonth();
  const day = lunar.getDay();

  // 3. 获取时支索引 (1-12)
  // 注意：如果是当前实时起局，需确保 lunar 对象已经传入了正确的时辰
  const hourZhiIndex = zhiTable.indexOf(lunar.getTimeZhi());

  // 4. 计算总和取余
  let juNum = (yearZhiIndex + month + day + hourZhiIndex) % 9;
  if (juNum === 0) juNum = 9;

  // 5. 判断阴阳遁：冬至后到夏至前为阳
  // 获取当前节气
  let jieQiName = lunar.getPrevJieQi().getName();
  const isYang = isYangPeriod(jieQiName);

  return {
    isYang: isYang,
    juNum: juNum,
    description: `${isYang ? '阳' : '阴'}遁${juNum}局`,
  };
}
/**
 * 阳盘奇门(时家奇门-拆补法)起局算法核心转换
 */
function getChaiBuJu(lunar) {
  // 1. 严格判断阴阳遁 (冬至后阳遁, 夏至后阴遁)
  // 获取当前节气
  let jieQiName = lunar.getPrevJieQi().getName();
  let isYang = isYangPeriod(jieQiName);

  // 2. 节气三元局数表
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
    大雪: [4, 7, 1],
  };

  // 3. 计算“符头”地支来定三元
  // 根据日干支寻找所属旬的符头
  // 乙亥日的符头是“甲戌”（戌属于下元）
  let dayXun = lunar.getDayXun(); // 获取日柱所属旬，如“甲戌”
  let fuTouZhi = dayXun.substring(1); // 取地支，如“戌”

  let yuanIndex = 0; // 上元 (子午卯酉)
  if (['寅', '申', '巳', '亥'].includes(fuTouZhi)) {
    yuanIndex = 1; // 中元
  } else if (['辰', '戌', '丑', '未'].includes(fuTouZhi)) {
    yuanIndex = 2; // 下元
  }

  let juNum = juMap[jieQiName][yuanIndex];

  return { isYang, juNum };
}
/**
 * 阳盘奇门(时家奇门-置闰法)起局算法核心转换
 */
function getZhiRunJu(lunar) {
  // 1. 节气局数表 (阳盘标准)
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
    大雪: [4, 7, 1],
  };

  // 2. 核心：寻找“符头”
  // 符头是当前日干支所属旬的“甲”或“己”日（如甲子、己卯、甲午、己酉等）
  // 在置闰法中，符头决定了现在该用哪个节气的“元”
  let dayGanZhi = lunar.getDayInGanZhi();
  let dayXun = lunar.getDayXun(); // 如“甲午”
  let fuTouZhi = dayXun.substring(1); // 取地支：午

  // 3. 判断上中下元
  let yuanIndex = 0; // 上元 (子午卯酉)
  if (['寅', '申', '巳', '亥'].includes(fuTouZhi)) yuanIndex = 1; // 中元
  else if (['辰', '戌', '丑', '未'].includes(fuTouZhi)) yuanIndex = 2; // 下元

  // 4. 定节气（置闰法的难点）
  // 置闰法不是取当前节气，而是根据符头来定。
  // 逻辑：找到最近的符头日，看该符头日处于哪个节气区间。
  // 为了简化演示，这里取“符头日”当天的节气归属。
  // 特殊逻辑：置闰处理 (芒种和大雪)
  // 如果符头超过节气9天以上，且遇到芒种或大雪，则执行置闰。
  // (此处为核心算法简化版，实际置闰需计算符头与交节时刻的偏移量)
  // 获取当前节气
  let jieQiName = lunar.getPrevJieQi().getName();
  let isYang = isYangPeriod(jieQiName);

  let juNum = juMap[jieQiName][yuanIndex];

  return {
    isYang,
    juNum,
    method: '置闰法',
    yuan: ['上元', '中元', '下元'][yuanIndex],
  };
}
