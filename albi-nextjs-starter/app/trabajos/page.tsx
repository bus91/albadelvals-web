import videos from "@/data/videos.json";
import VideoCard from "@/components/VideoCard";

export default function Page() {
  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Trabajos</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {videos.map((v, i) => (
          <VideoCard key={i} {...v} />
        ))}
      </div>
    </section>
  )
}
