import { day, sum, Sale } from "./demo";
import { useState } from "react";

export default function Dashboard({
  sales,
  now,
  money,
  count,
  low,
  inventory,
}: {
  sales: Sale[];
  now: number;
  money: (n: number) => string;
  count: number;
  low: number;
  inventory: () => void;
}) {
  const [offset, set] = useState(0);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - 6 + i);
    const list = sales.filter((s) => day(s.time) === day(+d));
    return {
      label: d.toLocaleDateString("es-NI", {
        weekday: "short",
        day: "numeric",
      }),
      list,
      value: sum(list),
    };
  });
  const { list, value, label } = days[6 - offset];
  const units: Record<string, number> = Object.create(null);
  list.forEach((s) =>
    s.lines.forEach((l) => (units[l.name] = (units[l.name] || 0) + l.qty)),
  );
  const best = Object.entries(units)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  return (
    <>
      <h2>{offset ? label : "Hoy"} · Resumen de ventas</h2>
      <div className="metrics">
        {[
          "Ventas",
          "Transacciones",
          "Ganancia estimada (25%)",
          "Productos",
        ].map((x, i) => (
          <section key={x}>
            {x}
            <h2>
              {[money(value), list.length, money(value * 0.25), count][i]}
            </h2>
          </section>
        ))}
      </div>
      <button className="warn" onClick={inventory}>
        {low} productos con existencias bajas o agotados →
      </button>
      <section>
        <h2>Últimos 7 días</h2>
        <div className="bars">
          {days.map((d, i) => (
            <button
              key={i}
              aria-pressed={6 - i === offset}
              title={money(d.value)}
              onClick={() => set(6 - i)}
            >
              <i
                style={{
                  height: Math.max(
                    3,
                    (145 * d.value) / Math.max(1, ...days.map((x) => x.value)),
                  ),
                }}
              />
              {d.label}
            </button>
          ))}
        </div>
      </section>
      <div className="metrics">
        <section>
          <h2>Más vendidos · {label}</h2>
          {best.map(([name, n]) => (
            <p key={name}>
              {name} · {n} uds.
              <progress max={best[0][1]} value={n} />
            </p>
          ))}
          {!best.length && "Sin ventas"}
        </section>
        <section>
          <h2>Formas de pago · {label}</h2>
          {[true, false].map((c) => {
            const n = sum(list.filter((s) => s.cash === c));
            return (
              <p key={String(c)}>
                {c ? "Efectivo" : "Tarjeta"} · {money(n)}
                <progress value={n} max={value || 1} />
              </p>
            );
          })}
        </section>
      </div>
    </>
  );
}
