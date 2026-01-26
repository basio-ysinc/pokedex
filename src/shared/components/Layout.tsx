import { Link, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/lib/utils'
import { useFavorites } from '@/features/favorites/hooks/useFavorites'

export function Layout() {
  const location = useLocation()
  const { favoritesCount } = useFavorites()

  const navLinks = [
    { to: '/', label: 'Pokedex' },
    { to: '/favorites', label: `Favorites (${favoritesCount})` },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-bold">Pokedex</span>
            </Link>

            <nav className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Button
                  key={link.to}
                  variant="ghost"
                  asChild
                  className={cn(
                    'text-muted-foreground',
                    location.pathname === link.to && 'text-foreground bg-accent'
                  )}
                >
                  <Link to={link.to}>{link.label}</Link>
                </Button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
