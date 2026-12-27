import "./globals.css";

export const metadata = { title: "DRUNIC CLOUD POS · Punto de venta" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Browser extensions such as LanguageTool add attributes to html before hydration.
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
