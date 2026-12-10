// 把 images-src/ 里的原图处理成 public/images/{name}-1200.webp 和 -2400.webp，
// 并把设计稿的统一调色烘焙进文件：saturate(.8) sepia(.12) contrast(1.03) brightness(.9)。
// 同时用首屏图生成微信分享缩略图 public/images/og-cover.jpg。
// 用法：npm run images
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { heroPhoto, imageDirectory, ogImagePath, photoPath, photoWidths } from '../src/data/image-config.mjs';

const SRC = path.resolve('images-src');
const PUBLIC = path.resolve('public');
const OUT = path.join(PUBLIC, imageDirectory);
const largestPhotoWidth = Math.max(...photoWidths);
const MAX_BYTES = 300 * 1024;
const MIN_QUALITY = 40;
const QUALITY_STEP = 6;
const IMAGE_EXTENSION = /\.(jpe?g|png|webp|tiff?|avif)$/i;

// CSS 滤镜矩阵（Filter Effects 规范），先饱和度再棕褐色
const sat = (s) => [
  [0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s],
  [0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s],
  [0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s],
];
const sepia = (a) => {
  const k = 1 - a;
  return [
    [0.393 + 0.607 * k, 0.769 - 0.769 * k, 0.189 - 0.189 * k],
    [0.349 - 0.349 * k, 0.686 + 0.314 * k, 0.168 - 0.168 * k],
    [0.272 - 0.272 * k, 0.534 - 0.534 * k, 0.131 + 0.869 * k],
  ];
};
function multiplyMatrices(left, right) {
  return left.map((row) => right[0].map((_, column) =>
    row.reduce((sum, value, index) => sum + value * right[index][column], 0),
  ));
}

const colorMatrix = multiplyMatrices(sepia(0.12), sat(0.8));
const contrast = 1.03;
const brightness = 0.9;
// contrast 后 brightness：out = ((x - 127.5) * contrast + 127.5) * brightness
const gain = contrast * brightness;
const offset = 127.5 * (1 - contrast) * brightness;

function gradeImage(file) {
  return sharp(file).rotate().toColourspace('srgb').recomb(colorMatrix).linear(gain, offset);
}

async function encodeWebp(file, width) {
  let quality = 82;
  while (true) {
    const buffer = await gradeImage(file)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();
    if (buffer.length <= MAX_BYTES || quality === MIN_QUALITY) {
      return { width, buffer, quality };
    }
    quality = Math.max(MIN_QUALITY, quality - QUALITY_STEP);
  }
}

fs.mkdirSync(SRC, { recursive: true });
const originals = fs.readdirSync(SRC, { withFileTypes: true })
  .filter((entry) => !entry.isDirectory() && IMAGE_EXTENSION.test(entry.name))
  .map((entry) => entry.name)
  .sort()
  .map((filename) => ({ filename, stem: filename.replace(IMAGE_EXTENSION, '') }));
const filenamesByStem = new Map();

for (const { filename, stem } of originals) {
  const key = stem.toLowerCase();
  const previous = filenamesByStem.get(key);
  if (previous) {
    throw new Error(`原图文件名冲突：${previous} 和 ${filename} 会生成同名图片。`);
  }
  filenamesByStem.set(key, filename);
}

fs.mkdirSync(OUT, { recursive: true });
if (originals.length === 0) {
  console.log('images-src/ 里没有图片。按 README 里的文件名放入原图后再运行。');
}

for (const { filename: original, stem } of originals) {
  const file = path.join(SRC, original);
  const { width: originalWidth } = await sharp(file).metadata();
  const outputs = await Promise.all(photoWidths.map((width) => encodeWebp(file, width)));
  for (const { width, buffer, quality } of outputs) {
    const destination = photoPath(stem, width);
    fs.writeFileSync(path.join(PUBLIC, destination), buffer);
    console.log(`${path.basename(destination)}  q${quality}  ${Math.round(buffer.length / 1024)}KB`);
  }
  if (originalWidth < largestPhotoWidth) {
    console.warn(`  ⚠ ${original} 原图只有 ${originalWidth}px 宽，整屏显示会发虚`);
  }
  if (stem === heroPhoto) {
    await gradeImage(file)
      .resize(1200, 630, { fit: 'cover' })
      .jpeg({ quality: 80 })
      .toFile(path.join(PUBLIC, ogImagePath));
    console.log(path.basename(ogImagePath));
  }
}
