'use client';

import CategorySection from "@/components/CategorySection";
import SongCard from "@/components/SongCard";
// import CategoryCard from "@/components/CategoryCard";
import { useEffect, useState } from "react";
// import { recentSongs, genres, decades, tags } from "@/lib/data";

type Song = {

  id: number;
  title: string;
  artist: string;
  slug: string;
  isNew?: boolean;
  genre: string;
  decade?: string;
};


export default function Home() {

  const [songs, setSongs] = useState<Song[]>([]);
  // const [form, setForm] = useState({ name: '', band: '', genre: '' });
  // const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchSong = async () => {
    try {
      const res = await fetch('/api/songs');
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setSongs(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load users');
      console.error(err, error);
    }
  };

  useEffect(() => {
    fetchSong();
  }, []);



  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* <div className="mb-12 text-center">
        <h1 className="text-4xl font-kanit font-medium mb-2">Potae</h1>
        <p className="text-zinc-500 font-kanit">
          Borhuu
        </p>
      </div> */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex-1">
          Hi
          {/* Featured content could go here */}
        </div>
        <div className="flex-1">
          {/* Featured content could go here */}
          asca
        </div>
      </div>
      
      <CategorySection title="Recent Songs" exploreLink="/explore">
        <div className="divide-y">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              title={song.title}
              artist={song.artist}
              slug={song.slug}
              isNew={song.isNew}
            />
          ))}
        </div>
      </CategorySection>

      <ul className="space-y-2">
        {songs.map((user) => (
          <li key={user.id} className="flex justify-between items-center border p-2 w-1/2">
            <span>
              {user.id}. {user.title} ({user.artist}, {user.genre})
            </span>
          </li>
        ))}
      </ul>

      {/* <CategorySection title="View by Genre">
        <div className="divide-y">
          {genres.map((genre) => (
            <CategoryCard
              key={genre.slug}
              title={genre.name}
              href={`/genres/${genre.slug}`}
            />
          ))}
        </div>
      </CategorySection>

      <CategorySection title="View by Decade">
        <div className="divide-y">
          {decades.map((decade) => (
            <CategoryCard
              key={decade.slug}
              title={decade.name}
              href={`/decades/${decade.slug}`}
            />
          ))}
        </div>
      </CategorySection>

      <CategorySection title="View by Tag">
        <div className="divide-y">
          {tags.map((tag) => (
            <CategoryCard
              key={tag.slug}
              title={tag.name}
              href={`/featured/${tag.slug}`}
            />
          ))}
        </div>
      </CategorySection> */}
    </div>
  );
}
