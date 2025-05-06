'use client';

import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

type Song = {
  id: number;
  title: string;
  artist: string;
  slug: string;
  isNew?: boolean;
  genre: string;
  decade: string;
};

export default function Page() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [form, setForm] = useState({ title: '', artist: '', genre: '', decade: '', slug: '' });
  const [editId, setEditId] = useState<number | null>(null);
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
    }
  };

  useEffect(() => {
    fetchSong();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editId ? `/api/songs` : `/api/songs`;
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: JSON.stringify({ ...form, id: editId }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!res.ok) throw new Error(editId ? 'Failed to update user' : 'Failed to create user');

      setForm({ title: '', artist: '', genre: '', decade: '', slug: '' });
      setEditId(null);
      fetchSong();
    } catch (err) {
      console.error(err);
      setError(editId ? 'Failed to update user' : 'Failed to create user');
    }
  };

  const handleEdit = (song: Song) => {
    setEditId(song.id);
    console.log(song.id)
    setForm({ title: song.title, artist: song.artist, genre: song.genre, decade: song.decade, slug: song.slug });
  };

  const handleDelete = async (id: number) => {
    try {

      const res = await fetch(`/api/songs?id=${id}`, { method: 'DELETE' });
      console.log(id)
      if (!res.ok) throw new Error('Failed to delete song');
      fetchSong();
    } catch (err) {
      console.error(err);
      setError('Failed to delete user');
    }
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Artist Manager</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="mb-6 space-y-2 flex flex-col w-1/2">
          <input
            placeholder="Song Name"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border px-2 py-1"
            required
          />

          <input
            placeholder="Artiist..."
            value={form.artist}
            onChange={(e) => setForm({ ...form, artist: e.target.value })}
            className="border px-2 py-1"
            required
          />
          <input
            placeholder="Genre..."
            value={form.genre}
            onChange={(e) => setForm({ ...form, genre: e.target.value })}
            className="border px-2 py-1"
            required
          />
          <input
            placeholder="Decade..."
            value={form.decade}
            onChange={(e) => setForm({ ...form, decade: e.target.value })}
            className="border px-2 py-1"
            required
          />

          <input
            placeholder="Slug..."
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            className="border px-2 py-1"
            required
          />
          {/* <button type="submit" className="bg-black text-white px-3 py-1 rounded">
          {editId ? 'Update' : 'Create'}
        </button> */}
          <Button type="submit">
            {editId ? 'Update' : 'Create'}
          </Button>
        </form>
      <ul className="space-y-2">
        {songs.map((song) => (
          <li key={song.id} className="flex justify-between items-center border p-2 w-1/2">
            <span>
              {song.id}. {song.title} ({song.artist}, {song.decade})
            </span>
            <div className="space-x-2">
              <button onClick={() => handleEdit(song)} className="text-blue-500">
                Edit
              </button>
              <button onClick={() => handleDelete(song.id)} className="text-red-500">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}