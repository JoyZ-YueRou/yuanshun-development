// 构建网站与生成图片共用的文件规格。
export const imageDirectory = '/images';
export const photoWidths = [1200, 2400];
export const heroPhoto = 'residential-render';
export const ogImagePath = `${imageDirectory}/og-cover.jpg`;

/** @param {string} name @param {number} width */
export function photoPath(name, width) {
  return `${imageDirectory}/${name}-${width}.webp`;
}
