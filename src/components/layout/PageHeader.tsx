import type { ReactNode } from "react";

/** Abertura das páginas internas. */
export function PageHeader({ title, description }: { title: ReactNode; description?: ReactNode }) {
  return (
    <section className="container pb-12 pt-16 md:pb-16 md:pt-24">
      <h1 className="max-w-[18ch] font-serif text-[42px] leading-[1.06] text-navy-950 md:text-[64px]">{title}</h1>
      {description && <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-navy-700">{description}</p>}
    </section>
  );
}
