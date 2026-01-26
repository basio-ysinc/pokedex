import { useFavoritesStore } from "../store/favorites.store";

export function useFavorites() {
  const favorites = useFavoritesStore((state) => state.favorites);
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) => state.isFavorite);

  return {
    favorites,
    favoritesCount: favorites.length,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  };
}

// 特定ポケモンの状態（再レンダリング最適化）
export function useFavoriteStatus(pokemonId: number) {
  const isFavorite = useFavoritesStore((state) => state.isFavorite(pokemonId));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return {
    isFavorite,
    toggleFavorite,
  };
}
