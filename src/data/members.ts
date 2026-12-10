// 成员名录：同一条记录保存中英文文案，共用成员编号、板块与项目。
import type { Lang } from '../i18n';
import {
  agricultureStats,
  businessNames,
  getProjectNames,
  propertyStats,
  type BusinessKey,
  type ProjectKey,
  type Stat,
} from './portfolio';

interface MemberCopy {
  name: string;
  founded: string;
  text: string;
  projectsLabel?: string;
}

interface Member {
  id: string;
  segments: readonly BusinessKey[];
  projects?: readonly ProjectKey[];
  stats?: Record<Lang, Stat[]>;
  copy: Record<Lang, MemberCopy>;
}

const members = {
  xinyuan: {
    id: 'm-xinyuan',
    segments: ['investment', 'operations'],
    projects: ['changyingGongyuan', 'changyingTower', 'yuyuan', 'luyuan'],
    copy: {
      zh: {
        name: '北京信远置业有限公司',
        founded: '1998 年 12 月',
        text: '远顺发展在北京的核心不动产投资与资产运营主体，开发建设了常楹公元、常楹大厦，并负责多个项目的业态梳理、空间优化和租户升级。',
        projectsLabel: '操盘及在管',
      },
      en: {
        name: 'Beijing Xinyuan Real Estate Co., Ltd.',
        founded: 'December 1998',
        text: "Yuanshun Development's main real estate investment and asset operations company in Beijing. It developed Changying Gongyuan and Changying Tower, and leads tenant-mix reviews, space optimization and tenant upgrades across several projects.",
        projectsLabel: 'Developed and managed',
      },
    },
  },
  wanliu: {
    id: 'm-wanliu',
    segments: ['investment', 'operations'],
    projects: ['kangqiao'],
    copy: {
      zh: {
        name: '北京信远万柳房地产开发有限公司',
        founded: '2000 年 7 月',
        text: '开发建设了海淀区的康桥水郡项目，项目建成后继续负责设施更新、环境提升和商业配套优化。',
        projectsLabel: '开发及运营',
      },
      en: {
        name: 'Beijing Xinyuan Wanliu Real Estate Development Co., Ltd.',
        founded: 'July 2000',
        text: 'Developed Kangqiao Shuijun in Haidian District and, since its completion, has continued to upgrade its facilities, surroundings and commercial amenities.',
        projectsLabel: 'Developed and operated',
      },
    },
  },
  chengdu: {
    id: 'm-chengdu',
    segments: ['investment', 'operations'],
    projects: ['chengduGongyuan', 'chengduGongyuanhui'],
    copy: {
      zh: {
        name: '成都信远置业有限公司',
        founded: '2010 年 9 月',
        text: '负责远顺发展在成都的地产投资、不动产持有和项目运营，工作包括物业硬件运维、商业招商调改、客户服务和资产价值评估。',
        projectsLabel: '持有并运营',
      },
      en: {
        name: 'Chengdu Xinyuan Real Estate Co., Ltd.',
        founded: 'September 2010',
        text: "Handles Yuanshun Development's real estate investment, property holding and project operation in Chengdu, including building maintenance, commercial leasing and tenant-mix adjustments, customer service and asset valuation.",
        projectsLabel: 'Held and operated',
      },
    },
  },
  antai: {
    id: 'm-antai',
    segments: ['property'],
    projects: ['kangqiao', 'yuyuan', 'luyuan', 'changyingGongyuan', 'changyingTower'],
    stats: propertyStats,
    copy: {
      zh: {
        name: '北京安泰众和物业管理有限公司',
        founded: '2005 年 7 月',
        text: '为住宅、商业和写字楼项目提供秩序维护、环境保洁、工程维保和客户服务，服务理念是「用心服务」。',
        projectsLabel: '在管项目',
      },
      en: {
        name: 'Beijing Antai Zhonghe Property Management Co., Ltd.',
        founded: 'July 2005',
        text: 'Provides security, cleaning, building systems maintenance and customer service for residential, commercial and office projects, guided by the motto "Serve with care".',
        projectsLabel: 'Projects managed',
      },
    },
  },
  yutian: {
    id: 'm-yutian',
    segments: ['agriculture'],
    stats: agricultureStats,
    copy: {
      zh: {
        name: '北京宇天恒业生态种植园有限公司',
        founded: '2006 年 11 月',
        text: '在顺义区后沙峪镇种植粮食果蔬、观赏花卉和绿化苗木，建有配套种植大棚和田园种植基地。',
      },
      en: {
        name: 'Beijing Yutian Hengye Eco-Plantation Co., Ltd.',
        founded: 'November 2006',
        text: 'Grows grain, fruit and vegetables, ornamental flowers and landscaping saplings in Houshayu Town, Shunyi District, with greenhouses and a cultivation site.',
      },
    },
  },
} satisfies Record<string, Member>;

export type MemberKey = keyof typeof members;

export function getMemberName(lang: Lang, key: MemberKey) {
  return members[key].copy[lang].name;
}

export function getMembers(lang: Lang) {
  return Object.values<Member>(members).map(({ id, segments, projects, stats, copy }) => ({
    ...copy[lang],
    id,
    segment: segments.map((segment) => businessNames[segment][lang]).join(' · '),
    projects: projects && getProjectNames(lang, projects),
    stats: stats?.[lang],
  }));
}
