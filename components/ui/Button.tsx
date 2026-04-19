import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "link";
type Size = "sm" | "md" | "lg";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  type?: "button" | "submit";
  className?: string;
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 font-display font-bold tracking-tight transition-all ease-soft duration-base select-none rounded-pill disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-tinta text-crema hover:bg-coral-ink hover:-translate-y-0.5 active:translate-y-0 shadow-md hover:shadow-lg",
  secondary:
    "bg-papel text-tinta border border-borde hover:bg-lino hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-tinta hover:bg-lino",
  link: "bg-transparent text-coral-ink underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-base",
  lg: "px-7 py-4 text-lg",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  ...rest
}: Props) {
  const cx = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cx} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cx} {...rest}>
      {children}
    </button>
  );
}
