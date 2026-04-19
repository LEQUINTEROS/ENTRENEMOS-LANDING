type Row = {
  name: string;
  token: string;
  size: string;
  weight: string;
  usage: string;
  sample: string;
  family: "display" | "sans";
  tight?: boolean;
};

export function TypeSpec({ rows }: { rows: Row[] }) {
  return (
    <div className="divide-y divide-borde border-y border-borde">
      {rows.map((r) => (
        <div key={r.name} className="grid md:grid-cols-12 gap-6 py-6 items-baseline">
          <div className="md:col-span-3">
            <p className="font-display font-bold text-base text-tinta">{r.name}</p>
            <p className="mt-1 font-mono text-xs text-tinta-tenue">{r.token}</p>
            <p className="mt-2 text-sm text-tinta-suave">
              {r.family === "display" ? "Nunito" : "Nunito Sans"} · {r.weight}
            </p>
            <p className="mt-1 text-sm text-tinta-tenue">{r.size}</p>
          </div>
          <div className="md:col-span-6">
            <p
              className={`${
                r.family === "display" ? "font-display" : "font-sans"
              } text-tinta ${r.tight ? "tracking-tight" : ""}`}
              style={{ fontSize: r.size, fontWeight: r.weight }}
            >
              {r.sample}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="text-sm text-tinta-suave pretty">{r.usage}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
