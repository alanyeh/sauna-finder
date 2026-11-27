export default function BrandTitle() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span>Sauna Finder</span>
      <span className="inline-flex items-center gap-1.5">
        <span className="font-sans text-[0.6em] font-normal tracking-normal text-warm-gray">by</span>
        <img
          src="/komma-logo.png"
          alt="KOMMA"
          width="19036"
          height="3971"
          className="block w-[4em] h-auto shrink-0"
        />
      </span>
    </span>
  );
}
