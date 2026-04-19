import { ReactNode } from "react";

type Size = "narrow" | "default" | "wide";

const sizes: Record<Size, string> = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export function Container({
  children,
  size = "default",
  className = "",
}: {
  children: ReactNode;
  size?: Size;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full px-5 md:px-8 ${sizes[size]} ${className}`}>
      {children}
    </div>
  );
}
