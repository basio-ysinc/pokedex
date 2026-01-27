import { Card, CardContent } from "@/components/ui/card";
import type { PokemonDetail } from "../types/pokemon.types";
import { cn } from "@/shared/lib/utils";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { Link } from "react-router-dom";
import { PokemonTypeTag } from "./PokemonTypeTag";
import { Skeleton } from "@/components/ui/skeleton";

type PokemonCardProps = {
  pokemon: PokemonDetail;
  className?: string;
};

export function PokemonCard({ pokemon, className }: PokemonCardProps) {
  const imageUrl =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default;

  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1",
        className
      )}
    >
      <CardContent className="p-4">
        <div className="flex justify-end mb-2">
          <FavoriteButton
            pokemon={{
              id: pokemon.id,
              name: pokemon.name,
              imageUrl,
            }}
            size="sm"
          />

          <Link to={`/pokemon/${pokemon.id}`}>
            <div className="aspect-square bg-muted rounded-lg mb-3 flex items-center justify-center">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={pokemon.name}
                  className="w-full h-full object-contain p-2"
                  loading="lazy"
                />
              ) : (
                <div className="text-muted-foreground">No image</div>
              )}
            </div>

            <p className="text-xs text-muted-foreground mb-1">
              #{String(pokemon.id).padStart(3, "0")}
            </p>

            <h3 className="font-semibold capitalize text-lg mb-2">
              {pokemon.name}
            </h3>

            <div className="flex flex-wrap gap-1">
              {pokemon.types.map((type) => (
                <PokemonTypeTag key={type.type.name} type={type.type.name} />
              ))}
            </div>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export function PokemonCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <Skeleton className="aspect-square rounded-lg mb-3" />
        <Skeleton className="h-3 w-12 mb-1" />
        <Skeleton className="h-6 w-24 mb-2" />
        <div className="flex gap-1">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
}
