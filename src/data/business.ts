// 四项业务与 b1–b4 锚点。图片、版式、成员和项目由中英文共用。
import type { Lang } from '../i18n';
import { getMemberName, type MemberKey } from './members';
import {
  agricultureStats,
  businessNames,
  getProjectNames,
  propertyStats,
  type BusinessKey,
  type ProjectKey,
  type Stat,
} from './portfolio';

interface BusinessCopy {
  tag: string;
  text: string;
  alt: string;
  services: string[];
}

interface Business {
  key: BusinessKey;
  id: string;
  image: string;
  position?: string;
  aspect: '16 / 10' | '4 / 5' | '3 / 2';
  layout: 'portrait-left' | 'portrait-right' | 'offset-right' | 'offset-left';
  entities: readonly MemberKey[];
  href?: string; // 业务详情页地址
  projects?: readonly ProjectKey[];
  stats?: Record<Lang, Stat[]>;
  copy: Record<Lang, BusinessCopy>;
}

const realEstateEntities = ['xinyuan', 'wanliu', 'chengdu'] as const;

const businesses: Business[] = [
  {
    key: 'investment',
    id: 'b1',
    image: 'residential-aerial',
    position: '40% 50%',
    aspect: '4 / 5',
    layout: 'portrait-left',
    entities: realEstateEntities,
    stats: {
      zh: [{ label: '业态', value: '高端住宅、商业配套、写字楼' }],
      en: [{ label: 'Property types', value: 'High-end residential, commercial amenities and offices' }],
    },
    copy: {
      zh: {
        tag: '北京 · 成都',
        text: '立足北京、布局成都，持有并运营高端住宅、商业配套和写字楼等多类不动产。',
        alt: '住宅社区鸟瞰，高层住宅与绿地',
        services: ['项目研判与市场调研', '投资评估与前期尽调', '不动产投资获取与持有'],
      },
      en: {
        tag: 'Beijing · Chengdu',
        text: 'Based in Beijing and active in Chengdu, we own and operate high-end residential, commercial and office properties.',
        alt: 'Aerial view of a residential community, with high-rise homes and green space',
        services: [
          'Project research and market analysis',
          'Investment appraisal and due diligence',
          'Acquiring and holding real estate',
        ],
      },
    },
  },
  {
    key: 'operations',
    id: 'b2',
    image: 'community-gate',
    position: '50% 60%',
    aspect: '3 / 2',
    layout: 'offset-right',
    entities: realEstateEntities,
    projects: [
      'kangqiao',
      'yuyuan',
      'luyuan',
      'changyingGongyuan',
      'changyingTower',
      'chengduGongyuan',
      'chengduGongyuanhui',
    ],
    copy: {
      zh: {
        tag: '住宅 · 商业 · 办公',
        text: '对持有的存量资产做精细化运维、业态优化和价值提升，实现资产保值增值。',
        alt: '住宅小区入口与门岗',
        services: ['商业业态规划、招商调改、租户管理', '写字楼及商业综合体日常经营', '设施升级、空间优化、资产价值评估'],
      },
      en: {
        tag: 'Residential · Commercial · Office',
        text: 'We maintain and operate our existing assets and improve their property and tenant mix to preserve and grow their value.',
        alt: 'Entrance and gatehouse of a residential compound',
        services: [
          'Commercial tenant-mix planning, leasing adjustments and tenant management',
          'Day-to-day operation of offices and commercial complexes',
          'Facility upgrades, space planning and asset valuation',
        ],
      },
    },
  },
  {
    key: 'property',
    id: 'b3',
    image: 'property-staff',
    position: '50% 40%',
    aspect: '4 / 5',
    layout: 'portrait-right',
    entities: ['antai'],
    stats: propertyStats,
    copy: {
      zh: {
        tag: '北京',
        text: '为住宅、商业和办公项目提供一体化物业服务，已建立标准化、精细化的服务体系。',
        alt: '物业服务人员在小区内',
        services: ['住宅：秩序安保、保洁绿化、设施巡检维修', '商业与办公：设备运维、公共环境、访客及车流秩序', '业主服务：报事报修、投诉咨询、跟进反馈'],
      },
      en: {
        tag: 'Beijing',
        text: 'We provide integrated property services for residential, commercial and office projects, with standardized procedures and close attention to day-to-day operations.',
        alt: 'Property service staff in a residential compound',
        services: [
          'Residential: security, cleaning, landscaping, inspections and repairs',
          'Commercial and office: building systems, public areas, visitor and traffic management',
          'Owner services: repair requests, inquiries and complaints, with follow-up',
        ],
      },
    },
  },
  {
    key: 'agriculture',
    id: 'b4',
    image: 'greenhouse-exterior',
    aspect: '16 / 10',
    layout: 'offset-left',
    entities: ['yutian'],
    stats: agricultureStats,
    copy: {
      zh: {
        tag: '顺义 · 后沙峪',
        text: '在顺义区后沙峪镇种植农作物、观赏花卉和绿化苗木，建有种植大棚和田园基地。',
        alt: '连栋玻璃温室外观',
        services: ['种植生产与大棚基地管护', '苗木花卉经营与田园运营', '基地水土、植被生态养护'],
      },
      en: {
        tag: 'Shunyi · Houshayu',
        text: 'We grow crops, ornamental flowers and landscaping saplings in greenhouses and fields in Houshayu Town, Shunyi District.',
        alt: 'Exterior of a multi-span glass greenhouse',
        services: [
          'Crop production and greenhouse management',
          'Sapling and flower sales and farm operations',
          'Soil, water and vegetation management across the site',
        ],
      },
    },
  },
];

export function getBusinesses(lang: Lang) {
  return businesses.map(({ key, entities, projects, stats, copy, ...business }, index) => ({
    ...business,
    ...copy[lang],
    name: businessNames[key][lang],
    number: String(index + 1).padStart(2, '0'),
    entities: entities.map((member) => getMemberName(lang, member)),
    projects: projects && getProjectNames(lang, projects),
    stats: stats?.[lang],
  }));
}
