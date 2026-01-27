import { usePokemonListWithDetails } from "../hooks/usePokemonListWithDetails";
import { PokemonCard, PokemonCardSkeleton } from "./PokemonCard";
import { PokemonPagination } from "./PokemonPagination";

type PokemonListProps = {
  page: number;
  onPageChange: (page: number) => void;
};

export function PokemonList({ page, onPageChange }: PokemonListProps) {
  const { pokemon, isLoading, isError, error, totalPages, currentPage } =
    usePokemonListWithDetails(page);

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-lg mb-2">
          Failed to load Pokemon list
        </p>
        <p className="text-muted-foreground text-sm">
          {error instanceof Error ? error.message : "Unknown error"}
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 20 }).map((_, i) => (
              <PokemonCardSkeleton key={i} />
            ))
          : pokemon.map((p) => <PokemonCard key={p.id} pokemon={p} />)}
      </div>
      <PokemonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
