import { create } from "zustand";
import { Photo } from "./photoData";

interface CartItem {
  photo: Photo;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (photo: Photo) => void;
  removeItem: (photoId: string) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  addItem: (photo) =>
    set((state) => {
      const existing = state.items.find((i) => i.photo.id === photo.id);
      if (existing) return state;
      return { items: [...state.items, { photo, quantity: 1 }] };
    }),
  removeItem: (photoId) =>
    set((state) => ({
      items: state.items.filter((i) => i.photo.id !== photoId),
    })),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.photo.price * i.quantity, 0),
}));
