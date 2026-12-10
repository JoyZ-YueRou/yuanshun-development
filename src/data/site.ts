// 全站文案（首页与「关于远顺」页共用）。zh 为中文原文，en 为英文版，两者字段一一对应。
import type { Lang } from '../i18n';

// 两种语言共用、不需翻译的联系信息
export const brand = { zh: '远顺发展', en: 'Yuanshun Development' } as const;
const companyNames: Record<Lang, string> = {
  zh: '北京远顺企业管理发展有限公司',
  en: 'Beijing Yuanshun Enterprise Management Development Co., Ltd.',
};
const vision: Record<Lang, string> = {
  zh: '深耕长久价值，共建恒美基业',
  en: 'Cultivating lasting value, building an enduring enterprise together',
};

const phone = '+86 10 8428 5588';
const contactShared = {
  phone,
  phoneHref: `tel:${phone.replace(/\s/g, '')}`,
};

const zh = {
  companyName: companyNames.zh,
  description:
    `${companyNames.zh}是一家综合性企业管理与资产运营平台，业务包括地产投资、资产运营、物业管理和生态种植。`,
  hero: {
    headline: vision.zh,
    dek: '综合性企业管理与资产运营平台，业务覆盖北京与成都。', // ≤ 40 字
    alt: '住宅项目效果图，楼群环绕中心园林',
  },
  about: {
    eyebrow: '关于远顺',
    title: '创始于北京',
    // 首页用的简短版本
    summary:
      '远顺发展集地产投资、资产运营、物业管理和生态种植于一体。旗下成员企业在各自领域经营多年，公司以资产管理为核心，坚持稳健经营、长期发展。',
    // 「关于远顺」页用的完整版本
    body: [
      '远顺发展集地产投资、资产运营、物业管理和生态种植于一体。旗下成员企业在各自领域经营多年，公司整合存量资产，以资产管理为核心，统筹各板块分工协作，实现综合价值持续增长。',
      '远顺发展坚守稳健经营之道，行稳而致远;深耕长期资产价值，聚力同心，共筑恒久美好的长青基业。',
    ],
    // 企业宗旨与愿景，原文照录
    principles: [
      { label: '企业宗旨', value: '行稳致远，盛业昌顺' },
      { label: '企业愿景', value: vision.zh },
    ],
    button: '公司简介',
    photoAlt: '温室长廊，两侧是立体种植架',
  },
  // 各页面的标题与描述（<title>、meta description）
  pages: {
    about: { title: '关于远顺 · 远顺发展', description: '远顺发展的公司简介、四个业务板块与五家成员企业。' },
  },
  members: {
    title: '五家成员企业',
    intro: '各业务板块由以下成员企业运营。',
  },
  business: {
    title: '四个业务板块',
    intro: '各业务由旗下成员企业分别运营。',
  },
  // 数据均来自《“远顺发展”企业简介》，上线前请客户确认
  facts: {
    title: '主要数据',
    items: [
      { value: '约 90 万', unit: '㎡', label: '在管物业面积' },
      { value: '4000', unit: '户以上', label: '服务业主' },
      { value: '约 420', unit: '亩', label: '生态种植用地' },
      { value: '2', unit: '座城市', label: '北京 · 成都' },
    ],
  },
  contact: {
    ...contactShared,
    closing: '欢迎与我们联系',
    title: '联系方式',
    address: '北京市朝阳区太阳宫北街二号院二号楼',
    copyright: `© 2025 ${companyNames.zh}`,
  },
  // 界面上的短文字
  ui: {
    nav: { home: '首页', about: '关于', business: '业务', members: '成员', contact: '联系' },
    footerNav: { about: '关于远顺', members: '成员企业' },
    navAria: '页面导航',
    footerNavAria: '页脚导航',
    footerNavTitle: '导航',
    phone: '电话',
    address: '地址',
    brandHome: '首页',
    heroBusiness: '了解业务',
    heroContact: '联系我们',
    bizIndexAria: '业务目录',
    learnMore: '了解', // 「了解」+ 业务名
    entities: '运营主体',
    services: '服务内容',
    projects: '在管项目',
    foundedIn: '成立于',
    // 语言切换按钮：显示另一种语言
    switchLabel: 'EN',
    switchName: 'English',
  },
};

type SiteContent = typeof zh;

// 英文版。公司、成员企业的英文名为暂译，项目名用拼音，上线前请客户确认。
const en: SiteContent = {
  companyName: companyNames.en,
  description:
    `${companyNames.en} is an integrated enterprise management and asset operations platform covering real estate investment, asset operations, property management and ecological agriculture.`,
  hero: {
    headline: vision.en,
    dek: 'An integrated enterprise management and asset operations platform serving Beijing and Chengdu.',
    alt: 'Rendering of a residential project, with towers around a central garden',
  },
  about: {
    eyebrow: 'About Yuanshun',
    title: 'Founded in Beijing',
    summary:
      'Yuanshun Development brings together real estate investment, asset operations, property management and ecological agriculture. Its member companies have each worked in their fields for many years. With asset management at its core, the company is committed to steady operation and long-term growth.',
    body: [
      'Yuanshun Development brings together real estate investment, asset operations, property management and ecological agriculture. Its member companies have years of experience in their respective fields. With asset management at its core, Yuanshun consolidates existing assets and coordinates work across its business segments to grow the value of its operations over time.',
      'Yuanshun Development is committed to disciplined operations and steady progress over the long term. It grows the long-term value of its assets and works across its businesses to build an enterprise that can thrive for generations.',
    ],
    principles: [
      { label: 'Mission', value: 'Steady progress, lasting prosperity' },
      { label: 'Vision', value: vision.en },
    ],
    button: 'Company profile',
    photoAlt: 'Greenhouse corridor lined with vertical growing racks',
  },
  pages: {
    about: {
      title: 'About · Yuanshun Development',
      description: 'Company profile, four business segments and five member companies of Yuanshun Development.',
    },
  },
  members: {
    title: 'Five member companies',
    intro: 'These member companies operate our business segments.',
  },
  business: {
    title: 'Four business segments',
    intro: 'Our member companies operate these business segments.',
  },
  facts: {
    title: 'Key figures',
    items: [
      { value: '900,000', unit: 'm²', label: 'Property under management (approx.)' },
      { value: '4,000+', unit: 'households', label: 'Homeowners served' },
      { value: '420', unit: 'mu', label: 'Land under ecological cultivation (approx.)' },
      { value: '2', unit: 'cities', label: 'Beijing · Chengdu' },
    ],
  },
  contact: {
    ...contactShared,
    closing: 'Get in touch',
    title: 'Contact',
    address: 'Building 2, Courtyard 2, Taiyanggong North Street, Chaoyang District, Beijing',
    copyright: `© 2025 ${companyNames.en}`,
  },
  ui: {
    nav: { home: 'Home', about: 'About', business: 'Business', members: 'Members', contact: 'Contact' },
    footerNav: { about: 'About Yuanshun', members: 'Member companies' },
    navAria: 'Site navigation',
    footerNavAria: 'Footer navigation',
    footerNavTitle: 'Navigate',
    phone: 'Phone',
    address: 'Address',
    brandHome: 'home',
    heroBusiness: 'Our business',
    heroContact: 'Contact us',
    bizIndexAria: 'Business index',
    learnMore: 'Learn about ',
    entities: 'Operated by',
    services: 'Services',
    projects: 'Projects',
    foundedIn: 'Founded',
    switchLabel: '中文',
    switchName: '中文',
  },
};

const sites: Record<Lang, SiteContent> = { zh, en };
export const getSite = (lang: Lang) => sites[lang];

// 内容面板背后的照片底纹（两种语言相同）：section 为页面上的段落 id，段落进入视口时交叉淡入（只用 1200w 图）
export const wash = {
  home: [
    { section: 'intro', image: 'greenhouse-interior' },
    { section: 'overview', image: 'residential-aerial' },
  ],
  about: [
    { section: 'about', image: 'greenhouse-interior' },
    { section: 'business', image: 'residential-aerial' },
    { section: 'members', image: 'willow-lake' },
  ],
} as const;
