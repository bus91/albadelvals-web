import Image from "next/image";
import gallery from "@/data/gallery.json";

export default function Page() {
  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Galería</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {gallery.map((g, i) => (
          <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl border">
            <Image src={g.src} alt={g.alt} fill sizes="33vw" className="object-cover" />
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm opacity-70">Sustituye estas imágenes en <code>/public/gallery</code>.</p>
    </section>
  )
}
