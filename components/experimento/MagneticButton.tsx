"use client";

import { useRef, type ReactNode, type CSSProperties } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  radius?: number;
  strength?: number;
};

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  style,
  radius = 120,
  strength = 0.22,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > radius) {
      el.style.transform = "translate(0,0)";
      return;
    }
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const common = {
    ref,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    className: `will-change-transform transition-transform duration-300 ease-out ${className}`,
    style,
  } as const;

  if (href) return <a href={href} {...common}>{children}</a>;
  return <button onClick={onClick} {...common}>{children}</button>;
}
