import { ReactNode } from "react";

export function Preview({
  label,
  children,
  bg = "papel",
}: {
  label?: string;
  children: ReactNode;
  bg?: "papel" | "crema" | "tinta";
}) {
  const bgCls =
    bg === "tinta" ? "bg-tinta" : bg === "crema" ? "bg-crema" : "bg-papel";
  return (
    <div className="rounded-lg border border-borde overflow-hidden">
      {label && (
        <div className="px-4 py-2 bg-lino/50 border-b border-borde text-xs font-mono text-tinta-suave uppercase tracking-wide">
          {label}
        </div>
      )}
      <div className={`p-8 md:p-10 ${bgCls}`}>{children}</div>
    </div>
  );
}
