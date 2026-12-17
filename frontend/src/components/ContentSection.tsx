import type { ReactNode } from "react";

export function ContentSection({
  id,
  className = "",
  containerClassName = "",
  children,
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={className}>
      <div>
        <div className={`container site-container ${containerClassName}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
