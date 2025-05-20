'use client';

import { useSession } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type User = {
  id: number;
  name: string;
  band: string;
  genre: string;
};

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({ name: '', band: '', genre: '' });
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  // const router = useRouter();

  // useEffect(() => {
  //   if (status === 'unauthenticated') {
  //     router.push('/log-in');
  //   } else if (status === 'authenticated') {
  //     fetchUsers();
  //   }
  // }, [status, router]);
  
  // if (status === 'loading') {
  //   return <p>Loading...</p>;
  // }

  useEffect(() => {
    fetchUsers();
  }, [])


  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load users');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editId ? `/api/guitarists` : `/api/guitarists`;
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: JSON.stringify({ ...form, id: editId }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!res.ok) throw new Error(editId ? 'Failed to update user' : 'Failed to create user');

      setForm({ name: '', band: '', genre: '' });
      setEditId(null);
      fetchUsers();
    } catch (err) {
      console.error(err);
      setError(editId ? 'Failed to update user' : 'Failed to create user');
    }
  };

  const handleEdit = (user: User) => {
    setEditId(user.id);
    setForm({ name: user.name, band: user.band, genre: user.genre });
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete user');
      fetchUsers();
    } catch (err) {
      console.error(err);
      setError('Failed to delete user');
    }
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Artist Manager</h1>

      <div className="p-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p>Welcome, {session?.user?.email}</p>
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* <form onSubmit={handleSubmit} className="mb-6 space-y-2 flex flex-col w-1/2">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border px-2 py-1"
          required
        />
        <input
          placeholder="Band"
          value={form.band}
          onChange={(e) => setForm({ ...form, band: e.target.value })}
          className="border px-2 py-1"
          // type="email"
          required
        />

        <input
          placeholder="Genre"
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
          className="border px-2 py-1"
          // type="email"
          required
        />
        <button type="submit" className="bg-black text-white px-3 py-1 rounded">
          {editId ? 'Update' : 'Create'}
        </button>
      </form> */}

      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="flex justify-between items-center border p-2 w-1/2">
            <span>
              {user.id}. {user.name} ({user.band}, {user.genre})
            </span>
            <div className="space-x-2">
              <button onClick={() => handleEdit(user)} className="text-blue-500">
                Edit
              </button>
              <button onClick={() => handleDelete(user.id)} className="text-red-500">
                Delete
              </button>
              <button onClick={() => handleSubmit} className="text-red-500">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}