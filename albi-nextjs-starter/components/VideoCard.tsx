import Image from "next/image";

export default function VideoCard({ title, client, youtubeId, description }: { title: string, client?: string, youtubeId: string, description?: string }) {
  const thumbnail = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
  return (
    <a href={`https://www.youtube.com/watch?v=${youtubeId}`} target="_blank" className="group block overflow-hidden rounded-2xl border">
      <div className="relative aspect-video">
        <Image src={thumbnail} alt={title} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition group-hover:scale-105" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{title}{client ? ` · ${client}` : ""}</h3>
        {description && <p className="text-sm opacity-70 mt-1">{description}</p>}
      </div>
    </a>
  )
}
