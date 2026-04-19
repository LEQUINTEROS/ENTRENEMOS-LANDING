import { ReactNode } from "react";

export function DSSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-16 md:py-20 border-t border-borde first:border-t-0">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display font-black text-3xl md:text-4xl text-tinta balanced">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-lg text-tinta-suave pretty">{description}</p>
        )}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
