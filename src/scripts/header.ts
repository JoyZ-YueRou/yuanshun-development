import { canObserve } from './env';

// 有首屏的页面：滚过首屏后顶栏切换为实色。没有首屏的页面，顶栏在模板里已是实色（is-solid），这里什么都不做。
export function initHeader() {
  const header = document.getElementById('site-header');
  const hero = document.getElementById('top');
  if (!header || !hero || !canObserve) return;

  let observer: IntersectionObserver | undefined;
  let observedHeaderHeight: number | undefined;
  const watchHero = () => {
    const height = header.offsetHeight;
    if (height === observedHeaderHeight) return;

    observedHeaderHeight = height;
    observer?.disconnect();
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) header.classList.toggle('is-solid', !entry.isIntersecting);
      },
      { rootMargin: `-${height}px 0px 0px 0px` },
    );
    observer.observe(hero);
  };
  watchHero();
  window.addEventListener('resize', watchHero, { passive: true });
}
