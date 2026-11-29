import type { AttractionType, Season, TipCategory, TransportMode } from '@/types/attraction';

/** 景点类型的中文标签与配色 */
export const TYPE_LABEL: Record<AttractionType, string> = {
  historical: '历史古迹',
  natural: '自然风光',
  mountain: '名山胜境',
};

export const TYPE_ORDER: AttractionType[] = ['historical', 'natural', 'mountain'];

/** 季节 */
export const SEASON_LABEL: Record<Season, string> = {
  spring: '春季',
  summer: '夏季',
  autumn: '秋季',
  winter: '冬季',
};

export const SEASON_ORDER: Season[] = ['spring', 'summer', 'autumn', 'winter'];

/** 贴士分类 */
export const TIP_CATEGORY_ORDER: TipCategory[] = [
  'gear',
  'weather',
  'safety',
  'etiquette',
  'avoid-pitfall',
];

export const TIP_CATEGORY_LABEL: Record<TipCategory, string> = {
  gear: '装备清单',
  weather: '天气与穿衣',
  safety: '安全提醒',
  etiquette: '礼仪与规定',
  'avoid-pitfall': '避坑经验',
};

export const TIP_CATEGORY_ICON: Record<TipCategory, string> = {
  gear: '🎒',
  weather: '🌤️',
  safety: '⚠️',
  etiquette: '📜',
  'avoid-pitfall': '💡',
};

/** 适宜度 */
export const SUITABILITY_LABEL: Record<number, string> = {
  5: '极适合',
  4: '适合',
  3: '适宜',
  2: '一般',
  1: '不宜',
};

/** 交通方式 */
export const TRANSPORT_MODE_LABEL: Record<TransportMode, string> = {
  train: '高铁 / 火车',
  flight: '飞机',
  car: '自驾',
  bus: '长途汽车',
  metro: '地铁',
  shuttle: '接驳 / 观光车',
  ropeway: '索道 / 缆车',
};

/** 客流 */
export const CROWD_LABEL: Record<string, string> = {
  low: '客流较少',
  medium: '客流适中',
  high: '客流高峰',
};

/** 详情页 Tab 定义 */
export const DETAIL_TABS = [
  { id: 'guide', label: '玩法攻略', hash: 'guide' },
  { id: 'transport', label: '交通与门票', hash: 'transport' },
  { id: 'stay', label: '吃住行', hash: 'stay' },
  { id: 'tips', label: '实用贴士', hash: 'tips' },
] as const;

export type DetailTabId = (typeof DETAIL_TABS)[number]['id'];

/** 排序方式 */
export const SORT_OPTIONS = [
  { id: 'recommended', label: '推荐序' },
  { id: 'rating', label: '评分' },
  { id: 'days', label: '游玩天数' },
  { id: 'popularity', label: '热度' },
] as const;

export type SortId = (typeof SORT_OPTIONS)[number]['id'];

/** localStorage 键前缀 */
export const STORAGE_PREFIX = 'trip:';

/** 站点信息 */
export const SITE = {
  name: 'Trip 旅行攻略',
  title: 'Trip 旅行攻略 —— 中国十大旅行景点详细攻略',
  description:
    '收录长城、故宫、兵马俑、泰山、黄山、漓江、张家界、九寨沟、布达拉宫、莫高窟十大景点，提供交通、门票、路线、打卡点与实用贴士的完整攻略。',
  url: 'https://francis452.github.io/trip',
  locale: 'zh_CN',
} as const;