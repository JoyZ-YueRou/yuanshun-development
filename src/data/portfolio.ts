import type { Lang } from '../i18n';

// 公司英文名为暂译，项目名沿用拼音。
export interface Stat {
  label: string;
  value: string;
}

export const businessNames = {
  investment: { zh: '地产投资', en: 'Real estate investment' },
  operations: { zh: '资产运营', en: 'Asset operations' },
  property: { zh: '物业管理', en: 'Property management' },
  agriculture: { zh: '生态种植', en: 'Ecological agriculture' },
};

export type BusinessKey = keyof typeof businessNames;

const projectNames = {
  kangqiao: { zh: '康桥水郡', en: 'Kangqiao Shuijun' },
  yuyuan: { zh: '太阳御园', en: 'Taiyang Yuyuan' },
  luyuan: { zh: '太阳绿园', en: 'Taiyang Lüyuan' },
  changyingGongyuan: { zh: '常楹公元', en: 'Changying Gongyuan' },
  changyingTower: { zh: '常楹大厦', en: 'Changying Tower' },
  chengduGongyuan: { zh: '成都太阳公元', en: 'Chengdu Taiyang Gongyuan' },
  chengduGongyuanhui: { zh: '成都公元汇', en: 'Chengdu Gongyuanhui' },
};

export type ProjectKey = keyof typeof projectNames;

export function getProjectNames(lang: Lang, projects: readonly ProjectKey[]) {
  return projects.map((project) => projectNames[project][lang]);
}

export const propertyStats: Record<Lang, Stat[]> = {
  zh: [
    { label: '在管面积', value: '约 90 万㎡' },
    { label: '服务业主', value: '超过 4000 户' },
  ],
  en: [
    { label: 'Area managed', value: 'approx. 900,000 m²' },
    { label: 'Homeowners served', value: 'over 4,000 households' },
  ],
};

export const agricultureStats: Record<Lang, Stat[]> = {
  zh: [
    { label: '土地', value: '约 420 亩' },
    { label: '其中', value: '罗各庄村约 350 亩，另有约 70 余亩' },
  ],
  en: [
    { label: 'Land', value: 'approx. 420 mu' },
    { label: 'Of which', value: 'approx. 350 mu in Luogezhuang Village, plus just over 70 mu elsewhere' },
  ],
};
