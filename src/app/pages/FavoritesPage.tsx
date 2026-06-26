import { FavoriteList } from "@/features/favorites/components/FavoriteList";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";
import { getFavoriteSummary } from "@/features/favorites/utils/favoriteSummary";

export function FavoritesPage() {
  const { favoritesCount } = useFavorites();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Favorites</h1>
        <p className="text-muted-foreground">
          {getFavoriteSummary(favoritesCount)}
        </p>
      </div>

      <FavoriteList />
    </div>
  );
}
