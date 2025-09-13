export default function Page() {
  return (
    <section className="prose max-w-none">
      <h1>Contacto</h1>
      <p>Puedes escribirme por WhatsApp con el botón verde, o usar este formulario (gratuito con Formspree).</p>
      <form action="https://formspree.io/f/your-id" method="POST" className="not-prose grid gap-3 max-w-xl">
        <input required name="name" placeholder="Nombre" className="border rounded-xl p-3" />
        <input required name="email" type="email" placeholder="Email" className="border rounded-xl p-3" />
        <textarea required name="message" placeholder="Cuéntame tu proyecto" rows={5} className="border rounded-xl p-3" />
        <button className="border rounded-xl p-3">Enviar</button>
      </form>
    </section>
  )
}
