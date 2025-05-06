import Link from "next/link";

interface SongCardProps {
  title: string;
  artist?: string;
  slug: string;
  isNew?: boolean;
}

export default function SongCard({ title, artist, slug, isNew = false }: SongCardProps) {
  return (
    <Link
      href={`/songs/${slug}`}
      className="block p-3 hover:bg-zinc-200 transition-colors rounded-md group"
    >
      {isNew && (
        <span className="inline-block px-2 py-0.5 bg-red-500 text-white text-xs rounded mb-1 font-medium">
          New
        </span>
      )}
      <div className="font-kanit font-medium group-hover:text-primary">
        {title}
      </div>
      {artist && (
        <div className="text-sm text-zinc-400 font-kanit font-light">
          {artist}
        </div>
      )}
    </Link>
  );
}
