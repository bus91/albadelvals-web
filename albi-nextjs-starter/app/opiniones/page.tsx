export default function Page() {
  return (
    <section className="prose max-w-none">
      <h1>Opiniones</h1>
      <p>Deja tu reseña aquí abajo. (Esta versión gratuita usa un Google Form incrustado. Luego podemos migrar a Supabase si quieres base de datos.)</p>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSf-placeholder/viewform?embedded=true"
          className="w-full h-full"
        >
          Cargando…
        </iframe>
      </div>
    </section>
  )
}
