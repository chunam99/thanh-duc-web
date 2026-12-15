export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 72 56" className="h-12 w-auto" aria-hidden>
        <path d="M10 34c6-18 16-26 26-26 4 0 8 1 12 4-10 2-18 10-22 22-2 6-2 12 0 16-8-2-14-8-16-16z" fill="#1FA64A" />
        <path d="M34 14c10-4 20 0 26 8 4 6 6 14 4 22-8-10-18-16-30-18-4 0-8 1-12 3 2-6 6-12 12-15z" fill="#E23B2C" />
        <path d="M48 12c8 2 16 10 18 22 1 8-1 14-6 18-2-10-8-18-16-24-4-3-8-5-14-6 4-6 10-10 18-10z" fill="#F2C200" />
        <text
          x="36"
          y="38"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="22"
          fontWeight="700"
          fill="#1B4A8A"
        >
          td
        </text>
      </svg>
      <span className="mt-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#7A1F4A]">
        THANH DUC
      </span>
    </div>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Logo />
      <div className="flex h-12 w-28 items-center justify-center rounded-sm bg-[#d9d9d9]">
        <span className="flex items-center gap-1 text-[#1F4E8C]">
          <span className="text-2xl font-bold leading-none">H</span>
          <span className="text-[10px] font-semibold leading-tight tracking-wide">
            THANHDUC
          </span>
        </span>
      </div>
    </div>
  );
}
