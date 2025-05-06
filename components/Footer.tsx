import Link from "next/link";
import { Facebook } from "lucide-react";

export default function Footer() {
  return (
    <div className="border-t py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm text-zinc-500">
        <Link href="https://www.facebook.com/" className="flex items-center gap-1 hover:text-zinc-800 transition-colors">
          <Facebook size={16} />
          Facebook
        </Link>
        <span>|</span>
        <Link href="/legal/privacy-policy" className="hover:text-zinc-800 transition-colors">
          Privacy Policy
        </Link>
        <span>|</span>
        <Link href="/about" className="hover:text-zinc-800 transition-colors">
          About us
        </Link>
      </div>
    </div>
  );
}
