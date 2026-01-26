import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FavoritesState } from "../types/favorites.types";

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (pokemon) =>
        set((state) => {
          // 重複チェック
          if (state.favorites.some((p) => p.id === pokemon.id)) {
            return state;
          }
          return { favorites: [...state.favorites, pokemon] };
        }),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((p) => p.id !== id),
        })),

      toggleFavorite: (pokemon) => {
        const { isFavorite, addFavorite, removeFavorite } = get();
        if (isFavorite(pokemon.id)) {
          removeFavorite(pokemon.id);
        } else {
          addFavorite(pokemon);
        }
      },

      isFavorite: (id) => get().favorites.some((p) => p.id === id),
    }),
    { name: "pokemon-favorites" } // LocalStorageのキー
  )
);
