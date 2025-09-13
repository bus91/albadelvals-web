import Link from "next/link";

export default function Page() {
  return (
    <section className="py-8">
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Filmmaker · Cantautora · Creativa</h1>
      <p className="mt-3 max-w-2xl text-lg opacity-80">
        Videoclips, historias que se quedan, y un estudio donde pagar poco suena bien.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/trabajos" className="rounded-xl border px-4 py-2">Ver trabajos</Link>
        <Link href="/contacto" className="rounded-xl border px-4 py-2">Contacto</Link>
      </div>
    </section>
  )
}
