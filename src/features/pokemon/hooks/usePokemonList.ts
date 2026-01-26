import { useQuery } from '@tanstack/react-query'
import { fetchPokemonList } from '../api/pokemon.api'

const ITEMS_PER_PAGE = 20

export function usePokemonList(page: number = 1) {
  const offset = (page - 1) * ITEMS_PER_PAGE

  return useQuery({
    queryKey: ['pokemon', 'list', page],
    queryFn: () => fetchPokemonList(ITEMS_PER_PAGE, offset),
    staleTime: 1000 * 60 * 5, // 5分キャッシュ
  })
}

export { ITEMS_PER_PAGE }
