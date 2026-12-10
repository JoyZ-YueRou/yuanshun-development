import { motionPreference } from './env';

// 每帧最多更新一次：进度条（所有页面）、首屏视差和图片漂移（有对应元素时）。
function measureDrift(images: NodeListOf<HTMLElement>, viewportHeight: number) {
  const offsets: { image: HTMLElement; position: string }[] = [];
  for (const image of images) {
    const { top, bottom, height } = image.getBoundingClientRect();
    if (bottom < -100 || top > viewportHeight + 100) continue;
    const fraction = Math.min(1, Math.max(0, (viewportHeight - top) / (viewportHeight + height)));
    offsets.push({ image, position: fraction.toFixed(3) });
  }
  return offsets;
}

export function initScrollEffects() {
  const progress = document.getElementById('progress-bar');
  const heroMedia = document.getElementById('hero-media');
  const driftImages = document.querySelectorAll<HTMLElement>('[data-drift]');
  if (!progress && !heroMedia && driftImages.length === 0) return;

  let pending = false;
  const update = () => {
    pending = false;
    const { innerHeight } = window;
    const scrollY = Math.max(0, window.scrollY);
    const animate = motionPreference.matches;
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    // 同一帧先读取布局，再写入样式，避免交替读写触发重复样式计算。
    const offsets = animate ? measureDrift(driftImages, innerHeight) : [];
    if (progress) {
      const fraction = scrollable > 0 ? Math.min(1, scrollY / scrollable) : 0;
      progress.style.transform = `scaleX(${fraction})`;
    }

    if (!animate) return;
    if (heroMedia && scrollY < innerHeight * 1.5) {
      const offset = (scrollY * 0.05).toFixed(1);
      heroMedia.style.transform = `translate3d(0, min(var(--drift), ${offset}px), 0)`;
    }
    for (const { image, position } of offsets) {
      image.style.setProperty('--p', position);
    }
  };
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) heroMedia?.style.removeProperty('transform');
    schedule();
  });
  update();
}
