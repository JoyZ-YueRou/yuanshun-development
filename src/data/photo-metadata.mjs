import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/** @typedef {{ pathname: string, filename: string }} PhotoFile */
/** @typedef {{ pathname: string, width: number }} PhotoVariant */
/** @typedef {{ variants: PhotoVariant[], placeholderStyle: string }} PhotoMetadata */

// 构建时同一张照片由中英文页面复用；开发预览重新读取文件。
/** @type {Map<string, Promise<PhotoMetadata>>} */
const buildMetadata = new Map();

/** @param {string[]} paths */
export function findPhotoFiles(paths) {
  const publicDir = path.join(process.cwd(), 'public');
  return paths
    .map((pathname) => ({ pathname, filename: path.join(publicDir, pathname) }))
    .filter(({ filename }) => existsSync(filename));
}

/**
 * @param {PhotoFile} previewFile
 * @param {PhotoFile[]} files
 * @returns {Promise<PhotoMetadata>}
 */
async function readMetadata(previewFile, files) {
  const image = sharp(previewFile.filename);
  const [preview, stats, variants] = await Promise.all([
    image.clone().resize(20).webp({ quality: 40 }).toBuffer(),
    image.stats(),
    Promise.all(files.map(async ({ pathname, filename }) => {
      const { width } = await sharp(filename).metadata();
      return width ? { pathname, width } : undefined;
    })),
  ]);

  const [red = 0, green = red, blue = red] = stats.channels.map(({ mean }) => Math.round(mean));
  const color = stats.channels.length < 3 ? `${red} ${red} ${red}` : `${red} ${green} ${blue}`;
  return {
    variants: variants.filter((variant) => variant !== undefined).sort((a, b) => a.width - b.width),
    placeholderStyle: `--lqip:url(data:image/webp;base64,${preview.toString('base64')});--dominant:rgb(${color})`,
  };
}

/** @param {PhotoFile[]} files */
export function getPhotoMetadata(files) {
  const [preview] = files;
  if (!preview) return;
  if (!import.meta.env.PROD) return readMetadata(preview, files);

  const key = JSON.stringify(files.map(({ filename }) => filename));
  const cached = buildMetadata.get(key);
  if (cached) return cached;

  const pending = readMetadata(preview, files).catch((error) => {
    buildMetadata.delete(key);
    throw error;
  });
  buildMetadata.set(key, pending);
  return pending;
}
