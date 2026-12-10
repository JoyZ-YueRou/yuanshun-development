import { withBase } from '../paths';
import { photoPath, photoWidths } from './image-config.mjs';
import { findPhotoFiles, getPhotoMetadata } from './photo-metadata.mjs';

function getPhotoFiles(name: string) {
  return findPhotoFiles(photoWidths.map((width) => photoPath(name, width)));
}

export function getPhotoPreview(name: string) {
  const [file] = getPhotoFiles(name);
  return file && withBase(file.pathname);
}

export async function getPhotoSources(name: string) {
  const metadata = await getPhotoMetadata(getPhotoFiles(name));
  if (!metadata) return null;

  const [small, second] = metadata.variants;
  if (!small) return null;

  const large = second ?? small;
  const src = withBase(large.pathname);
  return {
    src,
    srcset: small.width < large.width
      ? `${withBase(small.pathname)} ${small.width}w, ${src} ${large.width}w`
      : undefined,
    placeholderStyle: metadata.placeholderStyle,
  };
}
