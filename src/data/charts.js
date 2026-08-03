// ============================================================
// 数据洞察模块：图表数据（约数，通行口径）
// ============================================================

// 历代人口峰值（万人，约数）
export const populationData = [
  { name: '秦', value: 2000 },
  { name: '汉', value: 6000 },
  { name: '唐', value: 8000 },
  { name: '宋', value: 12000 },
  { name: '元', value: 9000 },
  { name: '明', value: 16000 },
  { name: '清', value: 43000 },
  { name: '民国', value: 54000 }
]

// 版图面积（万km²，约数）
export const areaData = [
  { name: '秦', value: 347 },
  { name: '汉', value: 609 },
  { name: '唐', value: 1237 },
  { name: '宋', value: 460 },
  { name: '元', value: 1372 },
  { name: '明', value: 997 },
  { name: '清', value: 1316 },
  { name: '民国', value: 960 }
]

// 皇帝在位年数（代表皇帝）
export const reignData = [
  { name: '康熙·清', value: 61 },
  { name: '乾隆·清', value: 60 },
  { name: '汉武帝·汉', value: 54 },
  { name: '忽必烈·元', value: 35 },
  { name: '朱元璋·明', value: 31 },
  { name: '唐太宗·唐', value: 23 },
  { name: '宋神宗·宋', value: 18 },
  { name: '武则天·周', value: 15 },
  { name: '秦始皇·秦', value: 11 }
]

// 治乱循环波浪图：年份 → 战乱指数（0-10，示意数据，波峰对应真实大战乱年代）
export const warWaveData = [
  [-221, 2], [-209, 9], [-202, 5], [-180, 1], [-127, 3], [-60, 4], [-30, 2],
  [9, 4], [23, 6], [57, 2], [150, 3], [184, 8], [220, 7], [265, 4],
  [290, 6], [317, 5], [383, 6], [420, 4], [500, 3], [535, 5], [581, 3],
  [618, 4], [626, 2], [755, 9], [875, 8], [907, 6], [960, 4], [1004, 3],
  [1127, 9], [1279, 8], [1351, 7], [1368, 4], [1449, 3], [1644, 7],
  [1840, 8], [1911, 6], [1937, 9], [1949, 3]
]

// 都城变迁
export const capitals = [
  { dynasty: '秦', city: '咸阳', note: '秦孝公迁都后沿用百余年' },
  { dynasty: '西汉', city: '长安', note: '"天下之中"，人口六十万' },
  { dynasty: '东汉', city: '洛阳', note: '光武帝刘秀定都' },
  { dynasty: '唐', city: '长安', note: '人口百万，万国来朝' },
  { dynasty: '北宋', city: '开封', note: '夜市通宵，世界最大都市' },
  { dynasty: '南宋', city: '临安（今杭州）', note: '"暖风熏得游人醉"' },
  { dynasty: '元', city: '大都（今北京）', note: '马可·波罗笔下的"汗八里"' },
  { dynasty: '明', city: '南京 → 北京', note: '永乐迁都，天子守国门' },
  { dynasty: '清', city: '北京', note: '沿用明紫禁城' },
  { dynasty: '民国', city: '南京', note: '1927 年定都' }
]

// 战争频率（每朝代大致战争年份合计，示意）
export const warFreqData = [
  { name: '秦', value: 14 },
  { name: '汉', value: 88 },
  { name: '三国魏晋南北朝', value: 180 },
  { name: '唐', value: 120 },
  { name: '宋辽金', value: 160 },
  { name: '元', value: 45 },
  { name: '明', value: 96 },
  { name: '清', value: 110 },
  { name: '民国', value: 37 }
]

export default {
  populationData,
  areaData,
  reignData,
  warWaveData,
  capitals,
  warFreqData
}
