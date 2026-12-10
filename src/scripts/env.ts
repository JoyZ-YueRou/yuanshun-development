// 各模块共用的环境判断
export const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
export const canObserve = 'IntersectionObserver' in window;
