import Link from "next/link";

interface CategoryCardProps {
  title: string;
  href: string;
}

export default function CategoryCard({ title, href }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="block p-3 hover:bg-zinc-200 transition-colors rounded-md"
    >
      <div className="font-kanit text-zinc-800">
        {title}
      </div>
    </Link>
  );
}
