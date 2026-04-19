type SwatchProps = {
  name: string;
  token: string;
  hex: string;
  role?: string;
  onDark?: boolean;
};

export function Swatch({ name, token, hex, role, onDark }: SwatchProps) {
  return (
    <div className="rounded-lg border border-borde bg-papel overflow-hidden">
      <div
        className="h-28 w-full border-b border-borde flex items-end p-3"
        style={{ backgroundColor: hex }}
      >
        <span
          className={`text-xs font-mono tracking-tight ${
            onDark ? "text-crema" : "text-tinta"
          }`}
        >
          {hex.toUpperCase()}
        </span>
      </div>
      <div className="p-4">
        <p className="font-display font-bold text-base text-tinta">{name}</p>
        <p className="mt-0.5 font-mono text-xs text-tinta-tenue">{token}</p>
        {role && <p className="mt-2 text-sm text-tinta-suave">{role}</p>}
      </div>
    </div>
  );
}
