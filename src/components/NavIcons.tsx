"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import CartModal from "./CartModal";
import { useCartStore } from "@/hooks/useCartStore";
export default function NavIcons() {
  const [open,setOpen]=useState(false);
  const items=useCartStore((state)=>state.items);
  const hydrated=useCartStore((state)=>state.hydrated);
  const count=items.reduce((sum,item)=>sum+item.quantity,0);
  useEffect(()=>{useCartStore.persist.rehydrate();},[]);
  return <div className="relative flex items-center gap-4">
    <Link href="/profile" aria-label="Account" className="text-sm font-medium">Account</Link>
    <button type="button" onClick={()=>setOpen((value)=>!value)} className="relative rounded-full border px-4 py-2 text-sm font-semibold">Bag <span className="ml-1 rounded-full bg-orange-600 px-2 py-0.5 text-xs text-white">{hydrated?count:0}</span></button>
    {open && <CartModal onClose={()=>setOpen(false)}/>}
  </div>;
}
