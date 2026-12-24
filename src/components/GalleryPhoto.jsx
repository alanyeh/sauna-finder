import { useState } from 'react';
import SaunaImage from './SaunaImage';
import { photoVariants } from '../lib/saunaImages';

export default function GalleryPhoto({ src, alt }) {
  const [originalWidth, setOriginalWidth] = useState(null);
  const width = photoVariants(src).at(-1)?.width || originalWidth;
  const small = width > 0 && width < 640;
  return <div className="flex items-center justify-center w-full aspect-[3/2] sm:aspect-video max-h-[560px] bg-light-border">
    <SaunaImage src={src} alt={alt} widths={[640, 960, 1280]}
      sizes={small ? `(max-width: ${width}px) 100vw, ${width}px` : '(max-width: 1023px) 100vw, 1152px'}
      className={`w-full h-full ${small ? 'object-contain' : 'object-cover'}`}
      style={small ? { maxWidth: width } : undefined} fetchPriority="high"
      onLoad={({ currentTarget }) => {
        if (!currentTarget.srcset) setOriginalWidth(currentTarget.naturalWidth);
      }} />
  </div>;
}
