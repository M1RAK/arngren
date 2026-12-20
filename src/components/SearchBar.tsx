"use client";
import { useRouter } from "next/navigation";
import { SearchIcon } from "./Icons";

export default function SearchBar() {
  const router = useRouter();
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const query = String(data.get("q") || "").trim();
        router.push(query ? `/list?name=${encodeURIComponent(query)}` : "/list");
      }}
      className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-brand/40"
    >
      <SearchIcon className="h-5 w-5 shrink-0 text-ink/70" />
      <input
        name="q"
        type="search"
        aria-label="Search products"
        placeholder="Search products…"
        className="w-full bg-transparent text-sm outline-none placeholder:text-ink/50"
      />
    </form>
  );
}
