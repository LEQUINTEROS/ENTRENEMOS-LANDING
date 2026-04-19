import { ReactNode } from "react";

type Stage = 1 | 2 | 3 | 4;

const borderColor: Record<Stage, string> = {
  1: "border-l-coral",
  2: "border-l-coral",
  3: "border-l-salvia",
  4: "border-l-salvia",
};

const label: Record<Stage, string> = {
  1: "tu nueva identidad",
  2: "tu nueva identidad",
  3: "tu nueva identidad",
  4: "tu identidad",
};

/**
 * The signature Entrenemos component: "voz de identidad emergente".
 * Left-border banner, never a chat bubble. Warm, quiet, never shouts.
 */
export function VozBanner({
  stage = 1,
  children,
  className = "",
}: {
  stage?: Stage;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-lg bg-papel px-5 py-4 border-l-[3px] ${borderColor[stage]} shadow-xs ${className}`}
    >
      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta-tenue mb-1.5">
        {label[stage]}
      </div>
      <p className="font-display text-lg text-tinta pretty">{children}</p>
    </div>
  );
}
