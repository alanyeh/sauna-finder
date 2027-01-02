import { useState } from 'react';
import { photoVariants, sharingPhoto, placeholder } from '../lib/saunaImages';
import { photoCredits } from '../lib/saunaPhotoCredits';

export default function SaunaImage({ src, alt, sizes = '(max-width: 767px) 100vw, 420px', widths = [320, 640, 960], ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const variants = photoVariants(src);
  const optimized = failedSrc !== src && variants.length > 0;
  const preferred = variants.find(v => v.width >= (widths[1] || widths[0])) || variants.at(-1);
  return <img {...props} alt={alt ? photoCredits[src]?.alt || alt : alt} decoding="async"
    src={failedSrc === src ? placeholder : optimized ? preferred.url : sharingPhoto(src)}
    srcSet={optimized ? variants.map(v => `${v.url} ${v.width}w`).join(', ') : undefined}
    sizes={optimized ? sizes : undefined}
    onError={() => {
      // Prerender deliberately aborts images. Keep the responsive URLs in static HTML.
      if (failedSrc !== src && !window.__PRERENDER__) setFailedSrc(src);
    }} />;
}
