"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { GridIcon, ListIcon } from "./Icons";

export default function SortBar() {
  const pathname = usePathname();
  const router = useRouter();
  const search = useSearchParams();
  const view = search.get("view") === "list" ? "list" : "grid";

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(search.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== "view") params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const toggle = (active: boolean) =>
    `flex h-9 w-9 items-center justify-center rounded-lg border ${
      active ? "border-brand bg-brand text-white" : "border-line bg-white"
    }`;

  return (
    <div className="flex items-center gap-3 text-sm">
      <label htmlFor="sort" className="text-ink/70">Sort by:</label>
      <select
        id="sort"
        value={search.get("sort") || "featured"}
        onChange={(e) => update("sort", e.target.value)}
        className="rounded-lg border border-line bg-white px-3 py-2"
      >
        <option value="featured">Most popular</option>
        <option value="newest">Newest</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="name-asc">Name</option>
      </select>
      <button aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => update("view", "")} className={toggle(view === "grid")}>
        <GridIcon className="h-4 w-4" />
      </button>
      <button aria-label="List view" aria-pressed={view === "list"} onClick={() => update("view", "list")} className={toggle(view === "list")}>
        <ListIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
