import manifest from '../data/optimized-images.json';
export interface OptimizedImage { src: string; srcSet: string; width: number; height: number; thumbnail: string; variants: { width: number; src: string }[]; }
export function imageFor(name: string): OptimizedImage {
  const result = (manifest as Record<string, OptimizedImage>)[name];
  if (!result) throw new Error(`Missing optimized image: ${name}. Run npm run images.`);
  return result;
}
