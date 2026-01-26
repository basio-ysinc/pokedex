import { useQuery } from "@tanstack/react-query";
import type { PokemonId } from "../types/pokemon.types";
import { fetchPokemonDetail } from "../api/pokemon.api";

export function usePokemonDetail(id: PokemonId | undefined) {
  return useQuery({
    queryKey: ["pokemon", "detail", id],
    queryFn: () => fetchPokemonDetail(id!),
    enabled: id !== undefined,
    staleTime: 1000 * 60 * 5, // 5分キャッシュ
  });
}
