import "./globals.css";
import Link from "next/link";
import { WhatsAppWidget } from "../components/WhatsAppWidget";

export const metadata = {
  title: "Alba del Vals — Portfolio",
  description: "Sitio web de Alba del Vals: filmmaker, cantautora y creativa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white">
        <header className="sticky top-0 z-30 border-b bg-white/70 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
            <Link href="/" className="font-semibold tracking-tight">Alba del Vals</Link>
            <div className="flex gap-4 text-sm">
              <Link href="/sobre-mi">Sobre mí</Link>
              <Link href="/trabajos">Trabajos</Link>
              <Link href="/galeria">Galería</Link>
              <Link href="/opiniones">Opiniones</Link>
              <Link href="/contacto">Contacto</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
        <footer className="border-t">
          <div className="mx-auto max-w-6xl p-4 text-sm opacity-70">
            © {new Date().getFullYear()} Alba del Vals · Hecho con Next.js · <a href="https://vercel.com" target="_blank">Vercel</a>
          </div>
        </footer>
        <WhatsAppWidget phone="+34600000000" message="¡Hola! Vengo desde tu web 🙌" />
      </body>
    </html>
  );
}
