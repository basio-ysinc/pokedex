import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/lib/utils'
import { useFavoriteStatus } from '../hooks/useFavorites'
import type { FavoritePokemon } from '../types/favorites.types'

type FavoriteButtonProps = {
  pokemon: FavoritePokemon
  size?: 'default' | 'sm' | 'lg'
  className?: string
}

export function FavoriteButton({
  pokemon,
  size = 'default',
  className,
}: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavoriteStatus(pokemon.id)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggle(pokemon)
  }

  const iconSize = {
    sm: 'h-4 w-4',
    default: 'h-5 w-5',
    lg: 'h-6 w-6',
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className={cn(
        'hover:bg-red-50 dark:hover:bg-red-950',
        className
      )}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart
        className={cn(
          iconSize[size],
          'transition-colors',
          isFavorite
            ? 'fill-red-500 text-red-500'
            : 'text-muted-foreground hover:text-red-500'
        )}
      />
    </Button>
  )
}
