import { useCallback } from 'react'
import { useFavoritesStore } from '../store/favorites.store'
import type { FavoritePokemon } from '../types/favorites.types'

export function useFavorites() {
  const favorites = useFavoritesStore((state) => state.favorites)
  const addFavorite = useFavoritesStore((state) => state.addFavorite)
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite)
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
  const isFavoriteCheck = useFavoritesStore((state) => state.isFavorite)

  const isFavorite = useCallback(
    (id: number) => isFavoriteCheck(id),
    [isFavoriteCheck]
  )

  return {
    favorites,
    favoritesCount: favorites.length,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  }
}

export function useFavoriteStatus(pokemonId: number) {
  const isFavorite = useFavoritesStore((state) =>
    state.favorites.some((p) => p.id === pokemonId)
  )
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  const toggle = useCallback(
    (pokemon: FavoritePokemon) => toggleFavorite(pokemon),
    [toggleFavorite]
  )

  return { isFavorite, toggle }
}
