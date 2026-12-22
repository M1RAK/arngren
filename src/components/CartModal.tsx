"use client";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { useCartStore } from "@/hooks/useCartStore";
import { getProductById } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
export default function CartModal({onClose}:{onClose:()=>void}) {
 const items=useCartStore((state)=>state.items);const removeItem=useCartStore((state)=>state.removeItem);
 const total=items.reduce((sum,line)=>sum+(getProductById(line.productId)?.priceMinor??0)*line.quantity,0);
 return <div className="absolute right-0 top-12 z-50 w-[min(92vw,390px)] rounded-2xl border border-line bg-white p-5 text-ink shadow-card">
  <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">Your cart</h2><button onClick={onClose} aria-label="Close cart">✕</button></div>
  {!items.length?<p className="py-8 text-center text-sm text-ink/60">Your cart is empty. Go find something interesting.</p>:<><div className="max-h-80 space-y-4 overflow-auto">{items.map((line)=>{const product=getProductById(line.productId);if(!product)return null;return <div key={line.productId} className="flex gap-3"><div className="relative h-20 w-20 shrink-0 rounded-lg bg-sand"><SafeImage src={product.images[0]?.src||"/product.png"} alt={product.name} fill className="object-contain p-2"/></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{product.name}</p><p className="mt-1 text-xs text-ink/60">Qty {line.quantity} · {formatMoney(product.priceMinor,product.currency)}</p><button onClick={()=>removeItem(line.productId)} className="mt-2 text-xs text-red-600 underline">Remove</button></div></div>})}</div><div className="mt-5 border-t border-line pt-4"><div className="flex justify-between font-bold"><span>Subtotal</span><span>{formatMoney(total)}</span></div><p className="mt-2 text-xs text-ink/60">Shipping is added at checkout.</p><Link onClick={onClose} href="/cart" className="mt-4 block rounded-xl bg-brand py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark">View cart</Link></div></>}
 </div>;
}
