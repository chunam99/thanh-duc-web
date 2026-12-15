const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ServiceIcon({ name }: { name: string }) {
  const common = "h-14 w-14 text-[#1F4E8C]";
  switch (name) {
    case "audit":
      return (
        <svg viewBox="0 0 48 48" className={common}>
          <rect x="8" y="6" width="24" height="32" rx="2" {...stroke} />
          <path d="M14 16h12M14 22h12M14 28h8" {...stroke} />
          <circle cx="34" cy="32" r="8" fill="#1F4E8C" />
          <path d="M31 32h6M34 29v6" stroke="#fff" strokeWidth="1.8" />
        </svg>
      );
    case "accounting":
      return (
        <svg viewBox="0 0 48 48" className={common}>
          <rect x="8" y="10" width="20" height="26" rx="2" fill="#1F4E8C" />
          <path d="M14 18h8M14 24h8M14 30h5" stroke="#fff" strokeWidth="1.6" />
          <rect x="24" y="16" width="16" height="20" rx="2" {...stroke} />
          <path d="M28 24h8M28 29h6" {...stroke} />
        </svg>
      );
    case "tax":
      return (
        <svg viewBox="0 0 48 48" className={common}>
          <rect x="10" y="8" width="20" height="28" rx="2" fill="#1F4E8C" />
          <path d="M16 16h8M16 22h8" stroke="#fff" strokeWidth="1.6" />
          <path d="M24 20l16 16-6 6-16-16z" {...stroke} />
          <circle cx="36" cy="40" r="2" fill="#1F4E8C" />
        </svg>
      );
    case "ma":
      return (
        <svg viewBox="0 0 48 48" className={common}>
          <rect x="8" y="10" width="32" height="28" rx="3" fill="#1F4E8C" />
          <circle cx="18" cy="24" r="5" fill="#fff" />
          <circle cx="30" cy="24" r="5" fill="#fff" />
          <path d="M22 24h4" stroke="#1F4E8C" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className={common}>
          <rect x="10" y="10" width="28" height="28" rx="4" fill="#1F4E8C" />
        </svg>
      );
  }
}

export function ReasonIcon({ name }: { name: string }) {
  const common = "mt-0.5 h-10 w-10 shrink-0 text-[#1F4E8C]";
  switch (name) {
    case "experts":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <circle cx="14" cy="12" r="4" {...stroke} />
          <circle cx="26" cy="12" r="4" {...stroke} />
          <path d="M8 28c1-5 4-8 8-8s7 3 8 8M20 28c1-5 4-8 8-8s7 3 8 8" {...stroke} />
        </svg>
      );
    case "training":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <rect x="10" y="8" width="20" height="24" rx="2" {...stroke} />
          <circle cx="20" cy="16" r="4" {...stroke} />
          <path d="M14 28c1-3 3-5 6-5s5 2 6 5" {...stroke} />
        </svg>
      );
    case "law":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <path d="M20 6v24M10 14h20" {...stroke} />
          <path d="M12 14c0 6 3 10 8 12 5-2 8-6 8-12" {...stroke} />
          <path d="M12 32h16" {...stroke} />
        </svg>
      );
    case "cost":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <rect x="8" y="10" width="24" height="20" rx="2" fill="#1F4E8C" />
          <text x="20" y="24" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
            $
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <circle cx="20" cy="20" r="10" {...stroke} />
        </svg>
      );
  }
}

export function PartnerGlyph({ name }: { name: string }) {
  const common = "h-10 w-10 text-[#1F4E8C]";
  switch (name) {
    case "piano":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <rect x="6" y="18" width="28" height="12" rx="1" {...stroke} />
          <path d="M10 18v12M16 18v12M22 18v8M28 18v8" {...stroke} />
        </svg>
      );
    case "shoes":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <path d="M6 24c8-2 12-8 18-8 8 0 10 4 10 8H6z" {...stroke} />
          <path d="M8 24v4h24v-4" {...stroke} />
        </svg>
      );
    case "kit":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <rect x="8" y="12" width="24" height="18" rx="3" {...stroke} />
          <path d="M16 12V9h8v3M20 18v8M16 22h8" {...stroke} />
        </svg>
      );
    case "bed":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <path d="M6 28V16h8c6 0 10 4 14 4h6v8" {...stroke} />
          <path d="M4 28h32" {...stroke} />
        </svg>
      );
    case "watch":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <circle cx="20" cy="20" r="8" {...stroke} />
          <path d="M20 16v4l3 2M16 10h8M16 30h8" {...stroke} />
        </svg>
      );
    case "hospital":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <rect x="10" y="8" width="20" height="24" rx="1" {...stroke} />
          <path d="M20 14v10M15 19h10" {...stroke} />
        </svg>
      );
    case "truck":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <path d="M6 24V14h16v10H6zM22 18h8l4 6v4H22v-10z" {...stroke} />
          <circle cx="12" cy="28" r="2.5" {...stroke} />
          <circle cx="28" cy="28" r="2.5" {...stroke} />
        </svg>
      );
    case "craft":
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <path d="M8 28l12-18 12 18H8z" {...stroke} />
          <circle cx="20" cy="20" r="3" {...stroke} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className={common}>
          <rect x="8" y="8" width="24" height="24" rx="4" {...stroke} />
        </svg>
      );
  }
}

export function GrowthIcon() {
  return (
    <svg viewBox="0 0 140 120" className="h-28 w-32 text-[#1F4E8C] md:h-36 md:w-40">
      <path
        d="M18 102V38l28 18V38l28 18V22l40-14"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path d="M96 8l28-2-10 24" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
