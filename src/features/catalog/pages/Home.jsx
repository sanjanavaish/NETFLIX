import React, { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useMovieStore } from '@/features/catalog/store/useMovieStore'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useListStore } from '@/features/account/store/useListStore'
import HeroBanner from '@/features/catalog/components/HeroBanner'
import MovieRow from '@/features/catalog/components/MovieRow'
import TrailerModal from '@/features/catalog/components/TrailerModal'
import { HeroSkeleton, RowSkeleton } from '@/components/Skeleton'
import Button from '@/components/Button'

export default function Home() {
  const { activeProfile } = useAuthStore()
  const { getHistory } = useListStore()
  const [activeTrailerMovie, setActiveTrailerMovie] = useState(null)
  const {
    featuredMovie,
    trending,
    topRated,
    originals,
    action,
    comedy,
    drama,
    horror,
    anime,
    popular,
    loading,
    error,
    fetchHomeData,
  } = useMovieStore()

  // Load home data on mount
  useEffect(() => {
    fetchHomeData()
  }, [fetchHomeData])

  // Get current profile history list
  const historyList = activeProfile ? getHistory(activeProfile.id) : []

  // 1. ERROR STATE
  if (error) {
    return (
      <div className="min-h-screen bg-netflix-bg text-white flex flex-col justify-center items-center p-8 space-y-4">
        <div className="glass p-8 rounded-2xl max-w-md text-center space-y-4 border-netflix-accent/20">
          <span className="text-4xl">🍿</span>
          <h2 className="text-2xl font-bold">Failed to load content</h2>
          <p className="text-netflix-text-secondary text-sm">
            {error || 'Unable to connect to streaming directory. Please verify your connection.'}
          </p>
          <Button onClick={fetchHomeData} className="w-full">
            Retry Connection
          </Button>
        </div>
      </div>
    )
  }

  // 2. LOADING STATE (Skeletons)
  if (loading || !featuredMovie) {
    return (
      <div className="bg-netflix-bg min-h-screen pb-12 space-y-8">
        <HeroSkeleton />
        <div className="space-y-4 -mt-24 relative z-20">
          <RowSkeleton />
          <RowSkeleton />
          <RowSkeleton />
        </div>
      </div>
    )
  }

  // 3. SUCCESS STATE
  return (
    <div className="bg-netflix-bg min-h-screen pb-16 space-y-8 select-none overflow-x-hidden">
      
      {/* Billboard Hero Banner */}
      <HeroBanner movie={featuredMovie} onInfoClick={setActiveTrailerMovie} />

      {/* Movie Row Stack */}
      {/* Negative margin overlay to raise row cards over hero banner bottom gradient (Netflix standard) */}
      <div className="space-y-4 md:space-y-8 relative z-20 -mt-16 md:-mt-28">
        
        {/* Profile Continue Watching History */}
        {historyList.length > 0 && (
          <MovieRow title="Continue Watching" movies={historyList} onInfoClick={setActiveTrailerMovie} />
        )}

        <MovieRow title="Trending Now" movies={trending} onInfoClick={setActiveTrailerMovie} />
        <MovieRow title="Netflix Originals" movies={originals} onInfoClick={setActiveTrailerMovie} />
        <MovieRow title="Popular on Platform" movies={popular} onInfoClick={setActiveTrailerMovie} />
        
        <MovieRow title="Action Thrillers" movies={action} onInfoClick={setActiveTrailerMovie} />
        <MovieRow title="Comedy Favorites" movies={comedy} onInfoClick={setActiveTrailerMovie} />
        <MovieRow title="Drama Masterpieces" movies={drama} onInfoClick={setActiveTrailerMovie} />
        <MovieRow title="Supernatural Horror" movies={horror} onInfoClick={setActiveTrailerMovie} />
        <MovieRow title="Anime Series" movies={anime} onInfoClick={setActiveTrailerMovie} />
        
        <MovieRow title="Top Rated" movies={topRated} onInfoClick={setActiveTrailerMovie} />
      </div>

      {/* Floating Interactive Trailer Lightbox Modal */}
      <AnimatePresence>
        {activeTrailerMovie && (
          <TrailerModal 
            movie={activeTrailerMovie} 
            onClose={() => setActiveTrailerMovie(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  )
}
