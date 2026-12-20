"use client";
import { useState } from "react";
import { useCartStore } from "@/hooks/useCartStore";
export default function Add({productId,stockNumber}:{productId:string;stockNumber:number}) {
  const [quantity,setQuantity]=useState(1);
  const [added,setAdded]=useState(false);
  const addItem=useCartStore((state)=>state.addItem);
  const hydrated=useCartStore((state)=>state.hydrated);
  const unavailable=stockNumber<1;
  return <div className="flex flex-col gap-4">
    <div className="flex items-center justify-between gap-4"><span className="text-sm font-medium">Quantity</span><div className="flex items-center rounded-full border"><button type="button" aria-label="Decrease quantity" disabled={quantity<=1} onClick={()=>setQuantity((q)=>q-1)} className="px-4 py-2 disabled:opacity-30">−</button><span className="min-w-6 text-center text-sm">{quantity}</span><button type="button" aria-label="Increase quantity" disabled={quantity>=stockNumber} onClick={()=>setQuantity((q)=>q+1)} className="px-4 py-2 disabled:opacity-30">+</button></div></div>
    <button type="button" disabled={unavailable || !hydrated} onClick={()=>{addItem(productId,quantity);setAdded(true);}} className="rounded-full bg-orange-600 px-6 py-4 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-300">{unavailable?"Unavailable":!hydrated?"Loading bag…":added?"Added to cart ✓":"Add to cart"}</button>
    {stockNumber>0 && stockNumber<=5 && <p className="text-xs text-orange-700">Only {stockNumber} left in this demo catalogue.</p>}
  </div>;
}
