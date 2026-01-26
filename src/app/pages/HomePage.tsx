import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PokemonList } from '@/features/pokemon/components/PokemonList'

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialPage = Number(searchParams.get('page')) || 1
  const [page, setPage] = useState(initialPage)

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
    setSearchParams({ page: String(newPage) })
  }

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
  )
}
