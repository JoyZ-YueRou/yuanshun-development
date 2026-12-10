// 静态站点可部署于域名根目录或 Astro 配置的子路径。
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(pathname: string) {
  return base + pathname;
}
