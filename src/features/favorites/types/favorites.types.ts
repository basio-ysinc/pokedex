export type FavoritePokemon = {
  id: number;
  name: string;
  imageUrl: string | null;
};

export type FavoritesState = {
  favorites: FavoritePokemon[];
  addFavorite: (pokemon: FavoritePokemon) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (pokemon: FavoritePokemon) => void;
  isFavorite: (id: number) => boolean;
};
