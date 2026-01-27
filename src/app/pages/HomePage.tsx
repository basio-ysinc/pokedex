import { PokemonList } from "@/features/pokemon/components/PokemonList";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export function HomePage() {
  const [searchParam, setSearchParam] = useSearchParams();
  const initialPage = Number(searchParam.get("page")) || 1;
  const [page, setPage] = useState(initialPage);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSearchParam({ page: String(newPage) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Pokedex</h1>
        <p className="text-muted-foreground">
          Browse and discover Pokemon from all generations
        </p>
      </div>

      <PokemonList page={page} onPageChange={handlePageChange} />
    </div>
  );
}
