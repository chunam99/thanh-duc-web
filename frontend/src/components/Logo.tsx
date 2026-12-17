import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-9 w-32 shrink-0 sm:h-10 sm:w-40 ${className}`}>
      <Image
        src="/images/logo.png"
        alt="Công ty TNHH Kiểm toán và Tư vấn Thanh Đức"
        fill
        sizes="(max-width: 640px) 128px, 160px"
        className="object-contain object-left"
      />
    </div>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative h-8 w-8 shrink-0 overflow-hidden rounded-lg ${className}`}
    >
      <Image
        src="/images/logo.png"
        alt="Thanh Đức"
        fill
        sizes="32px"
        className="object-cover object-left"
      />
    </div>
  );
}
