export default function CarouselArrowButton({ direction, onClick, disabled = false, variant = 'overlay', className = '', 'aria-label': ariaLabel }) {
  const header = variant === 'header';
  const style = header
    ? 'size-8 md:size-7 bg-[#f2f2f2] text-[#222] enabled:hover:bg-[#e5e5e5] disabled:text-[#ccc]'
    : 'size-6 bg-black/50 hover:bg-black/70 text-white z-10';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center rounded-full transition-colors ${style} ${className}`}
      aria-label={ariaLabel || (direction === 'left' ? 'Previous' : 'Next')}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={header ? 2 : 2.5} strokeLinecap="round" strokeLinejoin="round" className={header ? 'size-4' : 'size-3'}>
        <polyline points={direction === 'left' ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
      </svg>
    </button>
  );
}
