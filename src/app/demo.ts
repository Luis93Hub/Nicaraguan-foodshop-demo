export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};
export type Cart = {
  items: Record<number, number>;
  client: string;
  discount: number;
};
export type Sale = {
  id: number;
  time: number;
  lines: (Product & { qty: number })[];
  client: string;
  discount: number;
  total: number;
  cash: boolean;
  received: number;
  usd: boolean;
  rate: number;
};
export const empty = (): Cart => ({
  items: {},
  client: "Cliente de mostrador",
  discount: 0,
});
export const sku = (id: number) => String(1000 + id);
export const day = (time: number) => new Date(time).toLocaleDateString("es-NI");
export const searchKey = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export const sum = (sales: Sale[]) => sales.reduce((s, x) => s + x.total, 0);
export function initial(now: number) {
  const catalog = [
    ["Coca-Cola 500 ml", "Bebidas", 30, 48],
    ["Meneito Original", "Snacks", 15, 34],
    ["Arroz 1 kg", "Abarrotes", 55, 5],
    ["Pepsi 2 L", "Bebidas", 65, 20],
    ["Tortrix Picante", "Snacks", 20, 12],
    ["Leche entera 1 L", "Lácteos", 42, 8],
    ["Galletas Pozuelo", "Galletas", 28, 23],
    ["Victoria 350 ml", "Bebidas", 39, 29],
    ["Chiclets Adams", "Dulces", 8, 0],
    ["Café Presto 100 g", "Abarrotes", 125, 15],
    ["Churros Nica", "Snacks", 22, 17],
    ["Flor de Caña 7 años", "Licores", 520, 10],
  ] as const;
  const products: Product[] = catalog.map(
    ([name, category, price, stock], i) => ({
      id: i + 1,
      name,
      category,
      price: price * 100,
      stock,
    }),
  );
  const clients = [empty().client, "Ana López", "Carlos Ruiz", "María Pérez"];
  const sales: Sale[] = [];
  const rate = 36.6;
  for (let d = 6; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const start = new Date(date).setHours(0, 0, 0, 0);
    for (let i = 1; i <= [14, 21, 11, 17, 10, 15, 9][d]; i++) {
      const p = products[(i * 5 + d) % products.length];
      const qty = (i % 4) + 1,
        total = p.price * qty;
      sales.unshift({
        id: sales.length + 1,
        time: start + Math.floor(((+date - start) * i) / 23),
        lines: [{ ...p, qty }],
        client: clients[i % 4],
        discount: 0,
        total,
        cash: i % 3 !== 0,
        received: total,
        usd: false,
        rate,
      });
    }
  }
  return {
    products,
    clients,
    sales,
    rate,
    usd: false,
    dark: false,
    cart: { ...empty(), items: { 1: 2, 2: 1, 7: 1 } } as Cart,
    held: [] as Cart[],
    open: true,
    float: 150000,
    first: sales.filter((s) => day(s.time) !== day(now)).length + 1,
    operator: "Sofía Reyes",
    store: "Mercado Central",
  };
}
export type Demo = ReturnType<typeof initial>;
export function totals(products: Product[], cart: Cart) {
  const lines = products
    .filter((p) => cart.items[p.id])
    .map((p) => ({ ...p, qty: cart.items[p.id] }));
  const subtotal = lines.reduce((a, l) => a + l.qty * l.price, 0);
  return {
    lines,
    subtotal,
    total: Math.round((subtotal * (100 - cart.discount)) / 100),
    short: lines.some((l) => l.qty > l.stock),
  };
}
export function format(cents: number, usd = false, rate = 1) {
  return (usd ? "US$ " : "C$ ") + (Math.round(cents / (usd ? rate : 1)) / 100).toFixed(2);
}
