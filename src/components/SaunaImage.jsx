import { useState } from 'react';
import { photoVariants, resizedSaunaImage } from '../lib/saunaImages';
import { photoCredits } from '../lib/saunaPhotoCredits';

export function PhotoCredit({ src, overlay = false }) {
  const credit = photoCredits[src]?.credit;
  if (!credit) return null;
  return <small className={overlay
    ? 'absolute left-0 top-0 max-w-full bg-black/75 px-2 py-1 text-xs text-white pointer-events-none'
    : 'block mt-2 text-sm text-warm-gray'}>{credit}</small>;
}

export default function SaunaImage({ src, alt, sizes = '(max-width: 767px) 100vw, 420px', widths = [320, 640, 960], ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const variants = photoVariants(src);
  if (!variants.length && resizedSaunaImage(src, widths[0]) !== src) {
    for (const width of widths) variants.push({ width, url: resizedSaunaImage(src, width) });
  }
  const optimized = failedSrc !== src && variants.length > 0;
  const preferred = variants.find(v => v.width >= (widths[1] || widths[0])) || variants.at(-1);
  return <img {...props} alt={alt ? photoCredits[src]?.alt || alt : alt} decoding="async"
    src={optimized ? preferred.url : src}
    srcSet={optimized ? variants.map(v => `${v.url} ${v.width}w`).join(', ') : undefined}
    sizes={optimized ? sizes : undefined}
    onError={() => {
      // Prerender deliberately aborts images. Keep the responsive URLs in static HTML.
      if (optimized && !window.__PRERENDER__) setFailedSrc(src);
    }} />;
}
