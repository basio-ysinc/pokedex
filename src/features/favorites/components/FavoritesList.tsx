import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useFavorites } from '../hooks/useFavorites'
import { FavoriteButton } from './FavoriteButton'

export function FavoritesList() {
  const { favorites } = useFavorites()

  if (favorites.length === 0) {
    return <FavoritesEmptyState />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {favorites.map((pokemon) => (
        <Card
          key={pokemon.id}
          className="overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
        >
          <CardContent className="p-4">
            <div className="flex justify-end mb-2">
              <FavoriteButton pokemon={pokemon} />
            </div>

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

              <h3 className="font-semibold capitalize text-lg">
                {pokemon.name}
              </h3>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function FavoritesEmptyState() {
  return (
    <Card className="max-w-md mx-auto">
      <CardContent className="py-12 text-center">
        <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No favorites yet</h3>
        <p className="text-muted-foreground mb-4">
          Start adding Pokemon to your favorites by clicking the heart icon on
          any Pokemon card.
        </p>
        <Button asChild>
          <Link to="/">Browse Pokemon</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
