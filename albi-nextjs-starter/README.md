# Albi Next.js Starter (gratis, sin dominio)

**Qué tienes aquí**
- Next.js 14 (App Router) + Tailwind
- Secciones: Inicio, Sobre mí, Trabajos (YouTube), Galería, Opiniones (Google Form), Contacto (Formspree)
- Widget de WhatsApp flotante
- Listo para desplegar gratis en Vercel (subdominio .vercel.app)

## Cómo arrancar local
```bash
npm i
npm run dev
```
Abre http://localhost:3000

## Desplegar gratis (Vercel)
1. Crea cuenta en Vercel.
2. Sube este repo a GitHub.
3. En Vercel → New Project → Importa el repo → Deploy.
4. Obtendrás `https://tu-proyecto.vercel.app` (sin dominio propio).

## Editar desde Mac o Windows sin instalar nada
- Abre el repo en **StackBlitz** (botón "Code in the browser") o GitHub Codespaces.
- Todo en el navegador, desde cualquier ordenador.

## Personaliza
- Cambia el número en `components/WhatsAppWidget.tsx`.
- Sustituye vídeos en `data/videos.json` (YouTube IDs).
- Cambia imágenes en `/public/gallery`.
- En `app/opiniones/page.tsx` pega el enlace **Embed** de tu Google Form.
- En `app/contacto/page.tsx` pon tu endpoint de **Formspree**.

## Próximos pasos opcionales
- Migrar Opiniones a **Supabase** (gratis) para tener base de datos y panel.
- Añadir blog con MDX.
- SEO fino (sitemaps, Open Graph por página).
