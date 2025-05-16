// interface PageParams {
//   slug: string;
// }

// export default function SongPage({ params }: { params: PageParams }) {
//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen py-2">
//       <h1 className="text-2xl font-bold">Song Details</h1>
//       <p>Details for song with slug: {params.slug}</p>
//     </div>
//   );
// }

interface SongPageProps {
  params: {
    slug: string;
  };
}

export default function SongPage({ params }: SongPageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">Song Details</h1>
      <p>Details for song with slug: {params.slug}</p>
    </div>
  );
}

