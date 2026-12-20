"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = {
  ids: string[];
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  toggle: (id: string) => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((i) => i !== id) : [...s.ids, id],
        })),
    }),
    {
      name: "arngren-wishlist",
      skipHydration: true,
      partialize: (s) => ({ ids: s.ids }) as WishlistState,
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    }
  )
);
