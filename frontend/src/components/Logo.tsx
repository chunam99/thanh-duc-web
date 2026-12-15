import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative h-15.5 w-48 shrink-0 overflow-hidden ${className}`}
    >
      <Image
        src="/images/logo.png"
        alt="Công ty TNHH Kiểm toán và Tư vấn Thanh Đức"
        fill
        sizes="192px"
        className="object-contain"
      />
    </div>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return <Logo className={className} />;
}
