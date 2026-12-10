import { canObserve } from './env';

// 进入视口的小字只淡入一次（没有 JS 时始终可见）。
export function initFades() {
  const fades = document.querySelectorAll('.fade');
  if (fades.length === 0) return;
  const show = (element: Element) => element.classList.add('is-visible');
  if (!canObserve) {
    fades.forEach(show);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      show(target);
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -4% 0px' });
  const visible: Element[] = [];
  for (const element of fades) {
    if (element.getBoundingClientRect().top < window.innerHeight) {
      visible.push(element);
    } else {
      observer.observe(element);
    }
  }
  if (visible.length) setTimeout(() => visible.forEach(show), 60);
}
