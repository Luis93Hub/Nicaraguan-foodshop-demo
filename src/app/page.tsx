"use client";
import { useEffect, useRef, useState, ReactNode } from "react";
import {
  LayoutDashboard,
  ScanBarcode,
  Package,
  History,
  Users,
  Wallet,
  Settings,
  Moon,
  Sun,
  Maximize,
  Bell,
  Plus,
  Minus,
  Trash2,
  Pause,
  Search,
  X,
  Banknote,
  CreditCard,
  ReceiptText,
  Store,
  Menu,
  Keyboard,
} from "lucide-react";
import {
  Demo,
  Sale,
  Product,
  initial,
  empty,
  format,
  sku,
  totals,
  searchKey,
  sum,
  day,
} from "./demo";
import Dashboard from "./Dashboard";

const pages = [
  "Dashboard",
  "Punto de venta",
  "Inventario",
  "Historial de ventas",
  "Clientes",
  "Control de caja",
  "Configuración",
];
const icons = [
  LayoutDashboard,
  ScanBarcode,
  Package,
  History,
  Users,
  Wallet,
  Settings,
];
const key = "drunic-cloud-pos-demo-v1";
function Photo({ id }: { id: number }) {
  return id > 12 ? (
    <Package />
  ) : (
    <span
      className="photo"
      style={{
        backgroundPosition:
          (((id - 1) % 4) * 100) / 3 +
          "% " +
          Math.floor((id - 1) / 4) * 50 +
          "%",
      }}
    />
  );
}
function Modal({
  children,
  close,
  title,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-label={title}>
      <div className="row">
        <h2>{title}</h2>
        <button aria-label="Cerrar" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export default function App() {
  const [db, save] = useState<Demo>();
  const [now, tick] = useState(0);
  const [warning, warn] = useState(false);
  useEffect(() => {
    const t = Date.now();
    tick(t);
    try {
      save(JSON.parse(localStorage.getItem(key) || "null") || initial(t));
    } catch {
      save(initial(t));
      warn(true);
    }
    const timer = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (db)
      try {
        localStorage.setItem(key, JSON.stringify(db));
      } catch {
        warn(true);
      }
  }, [db]);
  return db ? (
    <Desk
      db={db}
      update={(changes) => save((old) => ({ ...old!, ...changes }))}
      now={now}
      warning={warning}
    />
  ) : (
    <h1>Abriendo DRUNIC CLOUD POS…</h1>
  );
}
function Desk({
  db,
  update,
  now,
  warning,
}: {
  db: Demo;
  update: (d: Partial<Demo>) => void;
  now: number;
  warning: boolean;
}) {
  const { products, clients, cart, held, sales, rate, usd, dark, open } = db;
  const [ticketOpen, setTicketOpen] = useState(false);
  const [page, go] = useState(1),
    [modal, show] = useState(""),
    [menu, toggle] = useState(false);
  const [query, search] = useState(""),
    [category, select] = useState("Todos"),
    [filter, stockFilter] = useState(false);
  const [cash, method] = useState(true),
    [amount, enter] = useState("");
  const [receipt, view] = useState<Sale>(),
    [edit, product] = useState<Product>();
  const [error, fail] = useState("");
  const input = useRef<HTMLInputElement>(null),
    pay = useRef<HTMLButtonElement>(null),
    pause = useRef<HTMLButtonElement>(null);
  const money = (n: number) => format(n, usd, rate);
  const { lines, total, subtotal, short } = totals(products, cart);
  const due = Math.round(total / (usd ? rate : 1)),
    received = cash ? Math.round(Number(amount) * 100) : due;
  const low = products.filter((p) => p.stock <= 8);
  const shift = sales.filter((s) => s.id >= db.first);
  const matches = (s: string) => searchKey(s).includes(searchKey(query.trim()));
  const visible = products.filter(
    (p) =>
      matches(p.name + " " + sku(p.id)) &&
      (category === "Todos" || category === p.category) &&
      (!filter || p.stock <= 8),
  );
  function close() {
    show("");
    fail("");
  }
  function navigate(i: number) {
    go(i);
    setTicketOpen(false);
    search("");
    select("Todos");
    stockFilter(false);
    toggle(false);
    close();
  }
  function adjust(p: Product, n: number) {
    const q = (cart.items[p.id] || 0) + n;
    if (q < 0 || (q > p.stock && n > 0)) return;
    update({ cart: { ...cart, items: { ...cart.items, [p.id]: q } } });
  }
  function charge() {
    if (
      !open ||
      !total ||
      short ||
      received < due ||
      !Number.isSafeInteger(received)
    )
      return;
    const sale = {
      id: sales.length + 1,
      time: Date.now(),
      client: cart.client,
      discount: cart.discount,
      lines,
      total,
      cash,
      received,
      usd,
      rate,
    };
    update({
      sales: [sale, ...sales],
      cart: empty(),
      products: products.map((p) => ({
        ...p,
        stock: p.stock - (cart.items[p.id] || 0),
      })),
    });
    setTicketOpen(false);
    view(sale);
    show("Venta completada");
    search("");
    select("Todos");
  }
  useEffect(() => {
    function shortcuts(e: KeyboardEvent) {
      if (page !== 1 || modal || e.repeat) return;
      if (e.key === "Escape" || e.key === "F2") setTicketOpen(false);
      const target = (
        { F2: input, F4: pause, F8: pay } as Record<
          string,
          { current: HTMLElement | null }
        >
      )[e.key]?.current;
      if (target) {
        e.preventDefault();
        if (e.key === "F2") target.focus();
        else target.click();
      }
    }
    window.addEventListener("keydown", shortcuts);
    return () => window.removeEventListener("keydown", shortcuts);
  }, [page, modal]);
  const finder = (
    <label className="find">
      <Search />
      <input
        ref={input}
        placeholder={
          page === 3
            ? "Buscar ticket o cliente"
            : page === 4
              ? "Buscar cliente"
              : "Buscar producto o código"
        }
        value={query}
        onChange={(e) => search(e.target.value)}
        onKeyDown={(e) => {
          if (
            page === 1 &&
            query.trim() &&
            e.key === "Enter" &&
            visible.length === 1
          ) {
            adjust(visible[0], 1);
            search("");
          }
        }}
      />
      {page === 1 && <kbd>F2</kbd>}
    </label>
  );
  const payment = [Banknote, CreditCard].map((Icon, i) => (
    <button
      key={i}
      aria-pressed={cash === (i === 0)}
      onClick={() => method(!i)}
    >
      <Icon />
      {i ? "Tarjeta" : "Efectivo"}
    </button>
  ));
  const ticketMoney = (n: number) => format(n, receipt?.usd, receipt?.rate);
  return (
    <div className={"app" + (dark ? " dark" : "")}>
      <nav className={menu ? "expanded" : ""}>
        <strong title="DRUNIC CLOUD POS">
          <Store /> <span>DRUNIC CLOUD POS</span>
        </strong>
        {pages.map((name, i) => {
          const Icon = icons[i];
          return (
            <button
              key={name}
              title={name}
              aria-label={name}
              aria-pressed={i === page}
              onClick={() => navigate(i)}
            >
              <Icon />
              <span>{name}</span>
            </button>
          );
        })}
        <button className="profile" onClick={() => navigate(6)}>
          <b>
            {db.operator
              .split(" ")
              .map((s) => s[0])
              .join("")
              .slice(0, 2)}
          </b>
          <span>
            {db.operator}
            <small>Cajero · Demo</small>
          </span>
        </button>
      </nav>
      <header>
        <button
          className="mobile"
          aria-label="Menú"
          onClick={() => toggle(!menu)}
        >
          <Menu />
        </button>
        <h1>{pages[page]}</h1>
        <span className="badge">DEMO</span>
        <small>
          {" "}
          Caja 01 · {open ? "Abierta" : "Cerrada"} ·{" "}
          {new Date(now).toLocaleTimeString("es-NI")}
        </small>
        <button onClick={() => update({ usd: !usd })}>
          {usd ? "USD" : "NIO"}
        </button>
        <button title="Notificaciones" onClick={() => show("Notificaciones")}>
          <Bell />
          {low.length}
        </button>
        <button title="Cambiar tema" onClick={() => update({ dark: !dark })}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          className="wide"
          title="Pantalla completa"
          onClick={async () => {
            try {
              if (document.fullscreenElement) await document.exitFullscreen();
              else await document.documentElement.requestFullscreen();
            } catch {
              show("Pantalla completa no disponible");
            }
          }}
        >
          <Maximize />
        </button>
      </header>
      {warning && <b role="alert">Almacenamiento local no disponible</b>}
      <main key={page} className={page === 1 ? "pos" : ""}>
        {page === 0 && (
          <Dashboard
            sales={sales}
            now={now}
            money={money}
            count={products.length}
            low={low.length}
            inventory={() => {
              navigate(2);
              stockFilter(true);
            }}
          />
        )}
        {page === 1 && (
          <>
            <article>
              <div className="row">
                {finder}
                <button
                  title="Atajos"
                  onClick={() => show("Atajos de teclado")}
                >
                  <Keyboard />
                </button>
                <button onClick={() => show("Ventas en espera")}>
                  En espera ({held.length})
                </button>
              </div>
              <div className="tabs">
                {["Todos", ...new Set(products.map((p) => p.category))].map(
                  (c) => (
                    <button
                      key={c}
                      aria-pressed={c === category}
                      onClick={() => select(c)}
                    >
                      {c}
                    </button>
                  ),
                )}
              </div>
              <div className="grid">
                {visible.map((p) => (
                  <button
                    className="card"
                    key={p.id}
                    disabled={!p.stock || cart.items[p.id] >= p.stock}
                    onClick={() => adjust(p, 1)}
                  >
                    <small>
                      {sku(p.id)}{" "}
                      <span className={p.stock <= 8 ? "orange" : ""}>
                        {p.stock ? p.stock + " uds." : "Agotado"}
                      </span>
                    </small>
                    <Photo id={p.id} />
                    {p.name}
                    <strong>
                      {money(p.price)}
                      <Plus />
                    </strong>
                  </button>
                ))}
              </div>
              {!visible.length && <p>Sin coincidencias</p>}
            </article>
            <button className="ticket-toggle primary" aria-expanded={ticketOpen}
              aria-controls="ticket" onClick={() => setTicketOpen(true)}>
              <ReceiptText /> Ver venta ({lines.reduce((n,l)=>n+l.qty,0)}) · {money(total)}
            </button>
            <aside id="ticket" aria-label="Venta actual" className={ticketOpen ? "opened" : ""}>
              <div className="row">
                <button className="ticket-close" aria-label="Volver al catálogo" onClick={() => setTicketOpen(false)}><X /></button>
                <ReceiptText />
                <h2>Venta #{sales.length + 1}</h2>
                <button
                  title="Pausar venta (F4)"
                  ref={pause}
                  disabled={!lines.length}
                  onClick={() => {
                    update({ held: [...held, cart], cart: empty() });
                    setTicketOpen(false);
                  }}
                >
                  <Pause />
                </button>
                <button
                  title="Vaciar"
                  disabled={!lines.length}
                  onClick={() => update({ cart: empty() })}
                >
                  <Trash2 />
                </button>
              </div>
              <select
                aria-label="Cliente"
                value={cart.client}
                onChange={(e) =>
                  update({ cart: { ...cart, client: e.target.value } })
                }
              >
                {clients.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <div className="lines">
                {lines.map((p) => (
                  <div className="line" key={p.id}>
                    <Photo id={p.id} />
                    <div>
                      {p.name}
                      <small>{money(p.price)} c/u</small>
                    </div>
                    <button
                      aria-label={"Restar " + p.name}
                      onClick={() => adjust(p, -1)}
                    >
                      <Minus />
                    </button>
                    {p.qty}
                    <button
                      aria-label={"Sumar " + p.name}
                      disabled={p.qty >= p.stock}
                      onClick={() => adjust(p, 1)}
                    >
                      <Plus />
                    </button>
                    <b>{money(p.price * p.qty)}</b>
                  </div>
                ))}
                {!lines.length && (
                  <p>Selecciona productos para iniciar una venta.</p>
                )}
              </div>
              <footer>
                <div className="row">
                  Subtotal <b>{money(subtotal)}</b>
                </div>
                <label className="row">
                  Descuento (%)
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={cart.discount || ""}
                    placeholder="0"
                    onChange={(e) =>
                      update({
                        cart: {
                          ...cart,
                          discount: Math.min(
                            99,
                            Math.max(0, Math.floor(+e.target.value)),
                          ),
                        },
                      })
                    }
                  />
                  − {money(subtotal - total)}
                </label>
                <h2 className="row">
                  Total <strong>{money(total)}</strong>
                </h2>
                <div className="methods">{payment}</div>
                <button
                  className="primary"
                  ref={pay}
                  disabled={open && (!due || short)}
                  onClick={() => {
                    if (!open) return navigate(5);
                    enter("");
                    show("Cobrar venta");
                  }}
                >
                  {!open
                    ? "Abrir caja"
                    : short
                      ? "Stock insuficiente"
                      : "Cobrar " + money(total) + " · F8"}
                </button>
              </footer>
            </aside>
          </>
        )}
        {page === 2 && (
          <>
            <div className="tabs">
              {finder}
              <button
                aria-pressed={filter}
                onClick={() => stockFilter(!filter)}
              >
                Stock bajo
              </button>
              <button
                className="primary"
                onClick={() => {
                  product(undefined);
                  show("Nuevo producto");
                }}
              >
                + Producto
              </button>
            </div>
            <section>
              <table>
                <thead>
                  <tr>
                    {[
                      "Producto",
                      "Código",
                      "Categoría",
                      "Precio",
                      "Unidades",
                      "Estado",
                      "",
                    ].map((x) => (
                      <th key={x}>{x}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <Photo id={p.id} />
                        {p.name}
                      </td>
                      <td>{sku(p.id)}</td>
                      <td>{p.category}</td>
                      <td>{money(p.price)}</td>
                      <td>{p.stock}</td>
                      <td
                        className={
                          !p.stock ? "red" : p.stock <= 8 ? "orange" : "green"
                        }
                      >
                        {!p.stock
                          ? "Agotado"
                          : p.stock <= 8
                            ? "Stock bajo"
                            : "Disponible"}
                      </td>
                      <td>
                        <button
                          onClick={() => {
                            product(p);
                            show("Editar producto");
                          }}
                        >
                          Editar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!visible.length && "Sin productos"}
            </section>
          </>
        )}
        {page === 3 && (
          <>
            {finder}
            <section>
              {sales
                .filter((s) =>
                  matches("#" + s.id + " " + s.client + " " + day(s.time)),
                )
                .map((s) => (
                  <button
                    className="item"
                    key={s.id}
                    onClick={() => {
                      view(s);
                      show("Ticket de venta");
                    }}
                  >
                    #{s.id} · {day(s.time)} <span>{s.client}</span>
                    {s.cash ? "Efectivo" : "Tarjeta"}{" "}
                    <b>{format(s.total, s.usd, s.rate)}</b>
                  </button>
                ))}
            </section>
          </>
        )}
        {page === 4 && (
          <>
            <div className="row">
              {finder}
              <button className="primary" onClick={() => show("Nuevo cliente")}>
                + Cliente
              </button>
            </div>
            <section>
              {clients.filter(matches).map((c) => {
                const list = sales.filter((s) => s.client === c);
                return (
                  <button
                    className="item"
                    key={c}
                    onClick={() => {
                      update({ cart: { ...cart, client: c } });
                      navigate(1);
                    }}
                  >
                    {c}
                    <span>
                      {list.length} compras · {money(sum(list))}
                    </span>
                    Seleccionar →
                  </button>
                );
              })}
            </section>
          </>
        )}
        {page === 5 && (
          <section>
            <h2>Caja 01 · {open ? "Turno abierto" : "Último cierre"}</h2>
            <p>Fondo inicial · {money(db.float)}</p>
            <p>
              {shift.length} ventas · {money(sum(shift))}
            </p>
            <p>Tarjeta · {money(sum(shift.filter((s) => !s.cash)))}</p>
            <p>Efectivo · {money(sum(shift.filter((s) => s.cash)))}</p>
            <h2>
              Esperado en caja ·{" "}
              {money(db.float + sum(shift.filter((s) => s.cash)))}
            </h2>
            <button
              className="primary"
              onClick={() => show(open ? "Cerrar caja" : "Abrir caja")}
            >
              {open ? "Cerrar" : "Abrir"} caja
            </button>
          </section>
        )}
        {page === 6 && (
          <section>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                update({
                  operator: String(data.get("operator")).trim(),
                  store: String(data.get("store")).trim(),
                  rate: Number(data.get("rate")),
                });
                show("Configuración guardada");
              }}
            >
              <label>
                Comercio
                <input
                  required
                  pattern=".*\S.*"
                  maxLength={36}
                  name="store"
                  defaultValue={db.store}
                />
              </label>
              <label>
                Cajero
                <input
                  required
                  pattern=".*\S.*"
                  maxLength={28}
                  name="operator"
                  defaultValue={db.operator}
                />
              </label>
              <label>
                Tipo de cambio simulado · C$ por dólar
                <input
                  required
                  name="rate"
                  type="number"
                  min="1"
                  max="100"
                  step=".01"
                  defaultValue={rate}
                />
              </label>
              <button className="primary">Guardar</button>
            </form>
            <p>
              Los datos de prueba se guardan en este navegador. Usa nombres
              ficticios.
            </p>
            <button onClick={() => show("Restablecer demo")}>
              Restablecer demo
            </button>
          </section>
        )}
      </main>
      {modal && (
        <Modal key={modal} title={modal} close={close}>
          {modal === "Atajos de teclado" && (
            <p>F2 Buscar · F4 Pausar · F8 Cobrar · Esc Cerrar</p>
          )}
          {modal === "Notificaciones" && (
            <>
              {!low.length && "Sin alertas"}
              {low.map((p) => (
                <button
                  className="item"
                  key={p.id}
                  onClick={() => {
                    navigate(2);
                    search(sku(p.id));
                  }}
                >
                  {p.name} · {p.stock ? p.stock + " disponibles" : "Agotado"}
                </button>
              ))}
            </>
          )}
          {modal === "Ventas en espera" && (
            <>
              {!held.length
                ? "Sin ventas pendientes"
                : "Al recuperar una venta, la actual quedará en espera."}
              {held.map((h, i) => (
                <button
                  className="item"
                  key={i}
                  onClick={() => {
                    update({
                      cart: h,
                      held: [
                        ...held.filter((_, j) => i !== j),
                        ...(lines.length ? [cart] : []),
                      ],
                    });
                    close();
                  }}
                >
                  {h.client} · {money(totals(products, h).total)} →
                </button>
              ))}
            </>
          )}
          {modal === "Cobrar venta" && (
            <>
              <h2>{money(total)}</h2>
              <div className="methods">{payment}</div>
              {cash && (
                <>
                  <label>
                    Recibido ({usd ? "USD" : "NIO"})
                    <input
                      inputMode="decimal"
                      value={amount}
                      placeholder="0.00"
                      onChange={(e) => {
                        const v = e.target.value.replace(",", ".");
                        if (/^\d{0,10}(\.\d{0,2})?$/.test(v)) enter(v);
                      }}
                    />
                  </label>
                  <div className="pad">
                    {"123456789.0⌫".split("").map((k) => (
                      <button
                        key={k}
                        onClick={() => {
                          const v =
                            k === "⌫" ? amount.slice(0, -1) : amount + k;
                          if (/^\d{0,10}(\.\d{0,2})?$/.test(v)) enter(v);
                        }}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => enter((due / 100).toFixed(2))}>
                    Monto exacto
                  </button>
                  <p>
                    {received >= due ? "Vuelto" : "Falta"} ·{" "}
                    {format(Math.abs((received || 0) - due), usd)}
                  </p>
                </>
              )}
              <button
                className="primary"
                disabled={!(received >= due)}
                onClick={charge}
              >
                Simular cobro
              </button>
            </>
          )}
          {receipt &&
            ["Venta completada", "Ticket de venta"].includes(modal) && (
              <>
                <div className="paper">
                  <h2>{db.store}</h2>DEMO · SIN VALOR FISCAL
                  <br />#{receipt.id} ·{" "}
                  {new Date(receipt.time).toLocaleString("es-NI")}
                  <p>{receipt.client}</p>
                  {receipt.lines.map((l) => (
                    <div className="row" key={l.id}>
                      {l.qty} × {l.name}
                      <b>{ticketMoney(l.price * l.qty)}</b>
                    </div>
                  ))}
                  <p>Descuento {receipt.discount}%</p>
                  <h2>Total {ticketMoney(receipt.total)}</h2>
                  {receipt.cash ? (
                    <p>
                      Recibido {format(receipt.received, receipt.usd)}
                      <br />
                      Vuelto{" "}
                      {format(
                        receipt.received -
                          Math.round(
                            receipt.total / (receipt.usd ? receipt.rate : 1),
                          ),
                        receipt.usd,
                      )}
                    </p>
                  ) : (
                    "Tarjeta"
                  )}
                </div>
                <div className="row">
                  <button onClick={() => window.print()}>Imprimir</button>
                  <button className="primary" onClick={close}>
                    {page === 1 ? "Nueva venta" : "Cerrar ticket"}
                  </button>
                </div>
              </>
            )}
          {modal.endsWith("producto") && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const p = {
                  id: edit?.id ?? products.length + 1,
                  name: String(data.get("name")).trim(),
                  category: String(data.get("category")).trim(),
                  stock: Number(data.get("stock")),
                  price: Math.round(Number(data.get("price")) * 100),
                };
                if (!p.name || !p.category || p.category === "Todos")
                  return fail("Revisa el nombre y la categoría.");
                update({
                  products: edit
                    ? products.map((x) => (x.id === p.id ? p : x))
                    : [...products, p],
                });
                navigate(2);
              }}
            >
              <label>
                Nombre
                <input
                  required
                  maxLength={40}
                  name="name"
                  defaultValue={edit?.name}
                />
              </label>
              <label>
                Categoría
                <input
                  required
                  maxLength={22}
                  name="category"
                  defaultValue={edit?.category}
                  list="cats"
                />
              </label>
              <datalist id="cats">
                {[...new Set(products.map((p) => p.category))].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </datalist>
              <label>
                Precio C$
                <input
                  name="price"
                  type="number"
                  required
                  min="1"
                  max="999999"
                  step=".01"
                  defaultValue={edit && edit.price / 100}
                />
              </label>
              <label>
                Existencias
                <input
                  name="stock"
                  required
                  type="number"
                  min="0"
                  max="99999"
                  defaultValue={edit?.stock}
                />
              </label>
              <button className="primary">Guardar producto</button>
            </form>
          )}
          {modal === "Nuevo cliente" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const c = String(
                  new FormData(e.currentTarget).get("name"),
                ).trim();
                if (!c || clients.some((x) => searchKey(x) === searchKey(c)))
                  return fail("Usa un nombre distinto.");
                update({ clients: [...clients, c] });
                search("");
                close();
              }}
            >
              <label>
                Nombre ficticio
                <input required name="name" maxLength={32} />
              </label>
              <button className="primary">Agregar</button>
            </form>
          )}
          {modal === "Cerrar caja" && (
            <button
              className="primary"
              onClick={() => {
                update({ open: false });
                close();
              }}
            >
              Confirmar cierre
            </button>
          )}
          {modal === "Abrir caja" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                update({
                  open: true,
                  float: Math.round(
                    Number(new FormData(e.currentTarget).get("float")) * 100,
                  ),
                  first: sales.length + 1,
                });
                close();
              }}
            >
              <label>
                Fondo inicial C$
                <input
                  required
                  name="float"
                  type="number"
                  min="0"
                  max="999999"
                  step=".01"
                  defaultValue="1500"
                />
              </label>
              <button className="primary">Iniciar turno</button>
            </form>
          )}
          {modal === "Restablecer demo" && (
            <>
              <p>Se borrarán tus cambios y ventas locales.</p>
              <button
                onClick={() => {
                  update(initial(Date.now()));
                  method(true);
                  navigate(1);
                }}
              >
                Confirmar reinicio
              </button>
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </Modal>
      )}
    </div>
  );
}
