import { Button } from "@/components/ui/button";
import { useFavoriteStatus } from "../hooks/useFavorites";
import type { FavoritePokemon } from "../types/favorites.types";
import { cn } from "@/shared/lib/utils";
import { Heart } from "lucide-react";

type FavoriteButtonProps = {
  pokemon: FavoritePokemon;
  size?: "default" | "sm" | "lg";
  className?: string;
};

export function FavoriteButton({
  pokemon,
  size = "default",
  className,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavoriteStatus(pokemon.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(pokemon);
  };

  const iconSize = {
    sm: "h-4 w-4",
    default: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("hover:bg-red-50 dark:hover:bg-red-950", className)}
      onClick={handleClick}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        className={cn(
          iconSize[size],
          "transition-colors",
          isFavorite
            ? "text-red-500 fill-red-500"
            : "text-muted-foreground hover:text-red-500"
        )}
      />
    </Button>
  );
}
