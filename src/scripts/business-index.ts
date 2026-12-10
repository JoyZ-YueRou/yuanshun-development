import { canObserve, motionPreference } from './env';

// 业务目录（只在「关于远顺」页）：高亮当前业务；手机端横向标签条溢出时让当前项保持可见。
export function initBusinessIndex() {
  const tabs = document.querySelector<HTMLOListElement>('.biz-tabs ol');
  if (!tabs || !canObserve) return;

  const links = tabs.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  const items = document.querySelectorAll('.biz-item');
  if (links.length === 0 || items.length === 0) return;

  const linksById = new Map(Array.from(links, (link) => [link.hash.slice(1), link]));
  let active = tabs.querySelector<HTMLAnchorElement>('[aria-current="true"]') ?? undefined;
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      const next = linksById.get(target.id);
      if (next !== active) {
        active?.removeAttribute('aria-current');
        next?.setAttribute('aria-current', 'true');
        active = next;
      }
      if (active && tabs.scrollWidth > tabs.clientWidth) {
        tabs.scrollTo({ left: active.offsetLeft - 20, behavior: motionPreference.matches ? 'smooth' : 'auto' });
      }
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  items.forEach((item) => observer.observe(item));
}
