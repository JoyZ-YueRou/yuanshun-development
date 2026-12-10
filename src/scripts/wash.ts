import { canObserve, motionPreference } from './env';

// 照片底纹：每层对应页面上的一个段落（data-wash = 段落 id，配置在 site.ts 的 wash）。
// 段落顶部越过视口 60% 处时交叉淡入；减少动态效果时不切换，只显示第一张。
export function initWash() {
  const layers = document.querySelectorAll<HTMLElement>('.wash-layer');
  if (layers.length < 2 || !canObserve) return;
  const sections = Array.from(layers, (layer) => document.getElementById(layer.dataset.wash ?? '')).filter(
    (section): section is HTMLElement => section !== null,
  );
  const [firstSection] = sections;
  if (!firstSection) return;

  let previous: string | undefined;
  const pick = () => {
    let active = firstSection.id;
    if (motionPreference.matches) {
      const boundary = window.innerHeight * 0.6;
      for (const section of sections) {
        if (section.getBoundingClientRect().top < boundary) active = section.id;
      }
    }
    if (active === previous) return;
    previous = active;
    layers.forEach((layer) => layer.classList.toggle('is-active', layer.dataset.wash === active));
  };
  const observer = new IntersectionObserver(pick, { rootMargin: '-55% 0px -40% 0px' });
  const updatePreference = () => {
    if (motionPreference.matches) {
      sections.forEach((section) => observer.observe(section));
    } else {
      observer.disconnect();
    }
    pick();
  };
  motionPreference.addEventListener('change', updatePreference);
  updatePreference();
}
