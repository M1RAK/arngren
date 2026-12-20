"use client";
import { useRouter } from "next/navigation";
export default function SearchBar() {
 const router=useRouter();
 return <form onSubmit={(event)=>{event.preventDefault();const data=new FormData(event.currentTarget);const query=String(data.get("q")||"").trim();router.push(query?`/list?name=${encodeURIComponent(query)}`:"/list");}} className="flex items-center gap-3 rounded-full bg-gray-100 px-4 py-2.5"><input name="q" type="search" placeholder="Search unusual finds..." className="w-full bg-transparent text-sm outline-none"/><button aria-label="Search" className="text-lg">⌕</button></form>;
}
