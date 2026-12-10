// 顶栏和页脚共用路径；页脚「联系」留在当前页。
import { getSite } from './site';
import { localize, pagePaths, type Lang, type PageKey } from '../i18n';

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderLink extends NavLink {
  page?: PageKey;
  hideOnPhone?: boolean;
}

export const navPaths = {
  business: `${pagePaths.about}#business`,
  members: `${pagePaths.about}#members`,
  contact: '#contact',
};

export function businessHref(lang: Lang, id: string) {
  return localize(lang, `${pagePaths.about}#${id}`);
}

export function getNav(lang: Lang, businesses: readonly { id: string; name: string }[]) {
  const { nav, footerNav } = getSite(lang).ui;
  const home = { label: nav.home, href: localize(lang, pagePaths.home) };
  const about: HeaderLink = {
    label: nav.about,
    href: localize(lang, pagePaths.about),
    page: 'about',
  };
  const business = { label: nav.business, href: localize(lang, navPaths.business) };
  const members = { label: nav.members, href: localize(lang, navPaths.members) };

  const header: HeaderLink[] = [
    { ...home, page: 'home', hideOnPhone: true },
    about,
    business,
    members,
    { label: nav.contact, href: navPaths.contact },
  ];

  return {
    header,
    footer: [
      home,
      { label: footerNav.about, href: about.href },
      business,
      { label: footerNav.members, href: members.href },
    ],
    businesses: businesses.map(({ name, id }) => ({ label: name, href: businessHref(lang, id) })),
  };
}
