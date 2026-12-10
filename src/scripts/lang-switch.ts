// 语言切换保留当前锚点，普通链接也支持无脚本导航。
export function initLangSwitch() {
  const link = document.querySelector<HTMLAnchorElement>('[data-lang-switch]');
  const destination = link?.getAttribute('href');
  if (!link || !destination) return;

  const syncHash = () => {
    link.setAttribute('href', destination + location.hash);
  };

  syncHash();
  window.addEventListener('hashchange', syncHash);
}
