"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProductById } from "@/lib/catalog";

export type CartLine = { productId: string; quantity: number };
type CartState = {
  items: CartLine[];
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  addItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};
export const useCartStore = create<CartState>()(persist((set)=>({
  items: [], hydrated: false,
  setHydrated: (value)=>set({hydrated:value}),
  addItem: (productId, quantity)=>set((state)=>{
    const product=getProductById(productId);
    if (!product || product.availability==="out_of_stock" || product.availability==="discontinued") return state;
    const max=product.stockQuantity ?? 99;
    const existing=state.items.find((item)=>item.productId===productId);
    const next=existing
      ? state.items.map((item)=>item.productId===productId?{...item,quantity:Math.min(item.quantity+quantity,max)}:item)
      : [...state.items,{productId,quantity:Math.min(quantity,max)}];
    return {items:next};
  }),
  removeItem:(productId)=>set((state)=>({items:state.items.filter((item)=>item.productId!==productId)})),
  setQuantity:(productId,quantity)=>set((state)=>({items:state.items.map((item)=>item.productId===productId?{...item,quantity}:item)})),
  clearCart:()=>set({items:[]}),
}),{name:"arngren-cart",skipHydration:true,onRehydrateStorage:()=> (state)=>state?.setHydrated(true)}));
