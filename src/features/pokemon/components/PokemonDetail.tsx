import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Progress } from '@/components/ui/progress'
import { usePokemonDetail } from '../hooks/usePokemonDetail'
import { PokemonTypeTag } from './PokemonTypeTag'
import { useFavoriteStatus } from '@/features/favorites/hooks/useFavorites'
import { cn } from '@/shared/lib/utils'

const statNames: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

const statColors: Record<string, string> = {
  hp: 'bg-red-500',
  attack: 'bg-orange-500',
  defense: 'bg-yellow-500',
  'special-attack': 'bg-blue-500',
  'special-defense': 'bg-green-500',
  speed: 'bg-pink-500',
}

export function PokemonDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: pokemon, isLoading, isError, error } = usePokemonDetail(id)
  const { isFavorite, toggle } = useFavoriteStatus(Number(id))

  if (isLoading) {
    return <PokemonDetailSkeleton />
  }

  if (isError || !pokemon) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-lg mb-4">
          Failed to load Pokemon details
        </p>
        <p className="text-muted-foreground text-sm mb-4">
          {error instanceof Error ? error.message : 'Unknown error'}
        </p>
        <Button onClick={() => navigate('/')}>Back to List</Button>
      </div>
    )
  }

  const imageUrl =
    pokemon.sprites.other?.['official-artwork']?.front_default ??
    pokemon.sprites.front_default

  const handleToggleFavorite = () => {
    toggle({
      id: pokemon.id,
      name: pokemon.name,
      imageUrl,
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate(-1)}>
        ← Back
      </Button>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Image Card */}
        <Card>
          <CardContent className="p-6">
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={pokemon.name}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <div className="text-muted-foreground">No Image</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  #{String(pokemon.id).padStart(3, '0')}
                </p>
                <CardTitle className="text-3xl capitalize">
                  {pokemon.name}
                </CardTitle>
              </div>
              <Button
                variant={isFavorite ? 'default' : 'outline'}
                size="icon"
                onClick={handleToggleFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {isFavorite ? '★' : '☆'}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Types */}
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Type
              </h3>
              <div className="flex gap-2">
                {pokemon.types.map((t) => (
                  <PokemonTypeTag key={t.type.name} type={t.type.name} />
                ))}
              </div>
            </div>

            {/* Physical Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  Height
                </h3>
                <p className="text-lg">{(pokemon.height / 10).toFixed(1)} m</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  Weight
                </h3>
                <p className="text-lg">{(pokemon.weight / 10).toFixed(1)} kg</p>
              </div>
            </div>

            {/* Abilities */}
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Abilities
              </h3>
              <div className="flex flex-wrap gap-2">
                {pokemon.abilities.map((a) => (
                  <span
                    key={a.ability.name}
                    className={cn(
                      'px-2 py-1 bg-muted rounded text-sm capitalize',
                      a.is_hidden && 'opacity-60'
                    )}
                  >
                    {a.ability.name.replace('-', ' ')}
                    {a.is_hidden && ' (Hidden)'}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Card */}
      <Card>
        <CardHeader>
          <CardTitle>Base Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pokemon.stats.map((stat) => (
              <div key={stat.stat.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">
                    {statNames[stat.stat.name] ?? stat.stat.name}
                  </span>
                  <span className="text-muted-foreground">{stat.base_stat}</span>
                </div>
                <Progress
                  value={(stat.base_stat / 255) * 100}
                  className="h-2"
                  indicatorClassName={statColors[stat.stat.name] ?? 'bg-primary'}
                />
              </div>
            ))}
            <div className="pt-2 border-t">
              <div className="flex justify-between text-sm font-medium">
                <span>Total</span>
                <span>
                  {pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function PokemonDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Skeleton className="h-10 w-20" />

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <Skeleton className="aspect-square rounded-lg" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Skeleton className="h-4 w-12 mb-2" />
            <Skeleton className="h-9 w-40" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Skeleton className="h-4 w-16 mb-2" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Skeleton className="h-4 w-12 mb-1" />
                <Skeleton className="h-6 w-16" />
              </div>
              <div>
                <Skeleton className="h-4 w-12 mb-1" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-24" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-8" />
              </div>
              <Skeleton className="h-2 w-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
