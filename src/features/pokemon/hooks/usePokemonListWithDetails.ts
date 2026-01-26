import { useQueries } from "@tanstack/react-query";
import {
  extractPokemonIdFromUrl,
  fetchPokemonDetail,
} from "../api/pokemon.api";
import { usePokemonList } from "./usePokemonList";
import type { PokemonDetail } from "../types/pokemon.types";

export function usePokemonListWithDetails(page: number = 1) {
  const listQuery = usePokemonList(page);

  const pokemonIds =
    listQuery.data?.results.map((p) => extractPokemonIdFromUrl(p.url)) ?? [];

  const detailQueries = useQueries({
    queries: pokemonIds.map((id) => ({
      queryKey: ["pokemon", "detail", id],
      queryFn: () => fetchPokemonDetail(id),
      staleTime: 1000 * 60 * 5, // 5 minutes
      enabled: listQuery.isSuccess,
    })),
  });

  const isLoading =
    listQuery.isLoading || detailQueries.some((q) => q.isLoading);
  const isError = listQuery.isError || detailQueries.some((q) => q.isError);

  const pokemon: PokemonDetail[] = detailQueries
    .map((q) => q.data)
    .filter((p): p is PokemonDetail => p !== undefined);

  const totalCount = listQuery.data?.count ?? 0;
  const totalPages = Math.ceil(totalCount / 20);

  return {
    pokemon,
    isLoading,
    isError,
    error: listQuery.error ?? detailQueries.find((q) => q.error)?.error,
    totalCount,
    totalPages,
    currentPages: page,
  };
}
