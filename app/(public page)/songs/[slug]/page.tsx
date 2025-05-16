// 
export default function SongPage({ params }: { params: { slug: string } }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">Song Details</h1>
      <p>Details for song with slug: {params.slug}</p>
    </div>
  );
}
