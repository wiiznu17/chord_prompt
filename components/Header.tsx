import Link from "next/link";
import { Input } from "./ui/input";
import { Search } from "lucide-react";
// import { Button } from "./ui/button";
import AddNew from "./buttons/AddNew";
import ReqMessage from "./buttons/ReqMessage";
import { DropdownGenre } from "./dropDown/dropdownGenre";
import { ThemeToggle } from "./buttons/ThemeToggle";
import { DropdownUser } from "./dropDown/dropDownUser";

export default function Header() {
  return (
    <div className="border-b py-3 px-8 sticky top-0 z-50 bg-background">
      <div className="max-w-8xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-kanit font-medium text-xl hover:opacity-80 transition-opacity">
            Potae
          </Link>
          <DropdownGenre />
        </div>

        <div className="flex items-center relative max-w-xs w-full">
          <div className="absolute left-2 top-1/2 -translate-y-1/2 text-zinc-400">
            <Search size={18} />
          </div>
          <Input
            placeholder="Search"
            className="pl-9 py-1 h-9 border rounded-md"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 text-xs">
            Cmd + K
          </div>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <AddNew />
          <ReqMessage />
          <DropdownUser />
        </div>
      </div>
    </div>
  );
}
