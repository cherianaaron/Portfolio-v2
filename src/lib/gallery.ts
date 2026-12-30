import type { ImageMetadata } from 'astro';

type ImageModules = Record<string, { default: ImageMetadata }>;

// Vite needs literal glob patterns, and cameras often write upper-case extensions.
const folders = {
  photos: import.meta.glob<{ default: ImageMetadata }>(
    '/photos/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    { eager: true },
  ),
  art: import.meta.glob<{ default: ImageMetadata }>(
    '/art/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
    { eager: true },
  ),
} satisfies Record<string, ImageModules>;

export interface GalleryImage {
  image: ImageMetadata;
  /** Null when the file still has its camera name, such as DSC_0123. */
  caption: string | null;
}

const cameraName = /^(img|image|dsc|dscn|dscf|dji|pxl|gopr|mvi|sam|photo|p)?[\s\d()e]*$/i;

function captionFrom(path: string): string | null {
  const file = path.split('/').pop() ?? '';
  const words = file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  if (cameraName.test(words)) return null;
  const text = words.replace(/^\d+\s+/, '');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function loadGallery(folder: keyof typeof folders): GalleryImage[] {
  return Object.entries(folders[folder])
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }))
    .map(([path, module]) => ({ image: module.default, caption: captionFrom(path) }));
}
