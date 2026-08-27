// src/stores/cartStore.ts
// Store Zustand para gestionar el carrito de compra.
// Dominio: Droguería - Minimercado

import { create } from 'zustand';
import type { Item } from '../types';

interface CartStore {
  // Productos en el carrito
  items: Item[];

  // Agrega un producto al carrito, sin duplicados
  addItem: (item: Item) => void;

  // Elimina un producto del carrito por id
  removeItem: (id: string) => void;

  // Vacía el carrito por completo
  clearAll: () => void;

  // Devuelve true si el producto con ese id ya está en el carrito
  isItemSaved: (id: string) => boolean;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (item) => {
    const alreadySaved = get().items.some((i) => i.id === item.id);
    if (alreadySaved) return;
    set((state) => ({ items: [...state.items, item] }));
  },

  removeItem: (id) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
  },

  clearAll: () => {
    set({ items: [] });
  },

  isItemSaved: (id) => {
    return get().items.some((i) => i.id === id);
  },
}));
