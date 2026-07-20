import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useListStore } from '@/features/account/store/useListStore'
import MovieCard from '@/features/catalog/components/MovieCard'
import Button from '@/components/Button'

export default function MyList() {
  const navigate = useNavigate()
  const { activeProfile } = useAuthStore()
  const { getWatchlist } = useListStore()

  const watchlist = activeProfile ? getWatchlist(activeProfile.id) : []

  return (
    <div className="bg-netflix-bg min-h-screen text-white select-none pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8 text-left">
        
        {/* Page Header */}
        <div className="border-l-4 border-netflix-primary pl-3 md:pl-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
            My List
          </h1>
          <p className="text-netflix-text-secondary text-xs md:text-sm font-light mt-1">
            Your custom watchlist of movies and TV shows.
          </p>
        </div>

        {/* Content list grid */}
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pt-2">
            {watchlist.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          // Empty State
          <div className="text-center py-24 max-w-md mx-auto space-y-6">
            <span className="text-6xl block animate-pulse">🎬</span>
            <h2 className="text-2xl font-bold">Your List is empty</h2>
            <p className="text-netflix-text-secondary text-sm leading-relaxed">
              Explore the latest blockbusters and television series on the homepage, and click the "+" icon to save titles here.
            </p>
            <Button onClick={() => navigate('/home')} className="px-8 py-3">
              Explore Home
            </Button>
          </div>
        )}

      </div>
    </div>
  )
}
