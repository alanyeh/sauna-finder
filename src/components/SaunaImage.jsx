import { useState } from 'react';
import { resizedSaunaImage } from '../lib/saunaImages';

export default function SaunaImage({ src, alt, sizes = '(max-width: 767px) 100vw, 420px', widths = [320, 640, 960], ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const optimized = failedSrc !== src && resizedSaunaImage(src, widths[0]) !== src;
  return <img {...props} alt={alt} decoding="async"
    src={optimized ? resizedSaunaImage(src, widths[1] || widths[0]) : src}
    srcSet={optimized ? widths.map(width => `${resizedSaunaImage(src, width)} ${width}w`).join(', ') : undefined}
    sizes={optimized ? sizes : undefined}
    onError={() => { if (optimized) setFailedSrc(src); }} />;
}
