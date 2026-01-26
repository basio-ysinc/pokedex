import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useFavorites } from '@/features/favorites/hooks/useFavorites'

export function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Favorites</h1>
        <p className="text-muted-foreground">
          Your favorite Pokemon collection ({favorites.length})
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            You haven't added any favorites yet.
          </p>
          <Button asChild>
            <Link to="/">Browse Pokemon</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {favorites.map((pokemon) => (
            <Card
              key={pokemon.id}
              className="overflow-hidden transition-all duration-200 hover:shadow-lg"
            >
              <CardContent className="p-4">
                <Link to={`/pokemon/${pokemon.id}`}>
                  <div className="aspect-square bg-muted rounded-lg mb-3 flex items-center justify-center">
                    {pokemon.imageUrl ? (
                      <img
                        src={pokemon.imageUrl}
                        alt={pokemon.name}
                        className="w-full h-full object-contain p-2"
                        loading="lazy"
                      />
                    ) : (
                      <div className="text-muted-foreground">No Image</div>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground mb-1">
                    #{String(pokemon.id).padStart(3, '0')}
                  </p>

                  <h3 className="font-semibold capitalize text-lg mb-2">
                    {pokemon.name}
                  </h3>
                </Link>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => removeFavorite(pokemon.id)}
                >
                  Remove from Favorites
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
