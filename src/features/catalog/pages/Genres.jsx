import React, { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { tmdbService } from '@/services/api'
import MovieCard from '@/features/catalog/components/MovieCard'
import { RowSkeleton } from '@/components/Skeleton'

const GENRES_LIST = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 16, name: 'Anime' },
  { id: 99, name: 'Documentaries' },
]

export default function Genres() {
  const [searchParams] = useSearchParams()
  const mediaType = searchParams.get('type') === 'tv' ? 'tv' : 'movie'
  
  const [selectedGenre, setSelectedGenre] = useState(GENRES_LIST[0].id)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Infinite Scroll state
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isFetchingMore, setIsFetchingMore] = useState(false)
  const sentinelRef = useRef(null)

  // Reset pagination state when filters change
  useEffect(() => {
    setPage(1)
    setHasMore(true)
  }, [selectedGenre, mediaType])

  // Fetch page 1 content
  useEffect(() => {
    const fetchGenreContent = async () => {
      setLoading(true)
      try {
        const data = await tmdbService.getMoviesByGenre(selectedGenre, mediaType)
        setMovies(data)
        setError(null)
      } catch (err) {
        setError(err.message || 'Failed to load content for this genre.')
      } finally {
        setLoading(false)
      }
    }
    fetchGenreContent()
  }, [selectedGenre, mediaType])

  // Infinite Scroll Observer
  useEffect(() => {
    if (loading || !hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetchingMore) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current)
    }

    return () => observer.disconnect()
  }, [movies, hasMore, isFetchingMore, loading])

  const loadMore = async () => {
    setIsFetchingMore(true)
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 750))
    
    // Duplicate existing movies with different IDs to simulate continuous feed
    const nextMovies = movies.map((m) => ({
      ...m,
      id: m.id + Math.floor(Math.random() * 1000000), // Random offset to ensure unique keys
    }))

    setMovies((prev) => [...prev, ...nextMovies])
    const nextPage = page + 1
    setPage(nextPage)
    
    // Limit to 3 pages for simulation purposes
    if (nextPage >= 3) {
      setHasMore(false)
    }
    setIsFetchingMore(false)
  }

  const categoryName = mediaType === 'tv' ? 'TV Shows' : 'Movies'

  return (
    <div className="bg-netflix-bg min-h-screen text-white select-none pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8 text-left">
        
        {/* Page Header */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight border-l-4 border-netflix-primary pl-3 md:pl-4 uppercase">
            Browse {categoryName}
          </h1>
          
          {/* Genre filter tags */}
          <div className="flex gap-2 overflow-x-auto py-2 scrollbar-none">
            {GENRES_LIST.map((genre) => (
              <button
                key={genre.id}
                onClick={() => setSelectedGenre(genre.id)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold border tracking-wider transition-all duration-300 cursor-pointer flex-shrink-0 ${
                  selectedGenre === genre.id
                    ? 'bg-netflix-primary border-netflix-primary text-white shadow-glow'
                    : 'bg-netflix-card border-netflix-border hover:border-white text-netflix-text-secondary hover:text-white'
                }`}
              >
                {genre.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content grid */}
        {loading ? (
          <div className="-mx-4 md:-mx-8">
            <RowSkeleton count={6} />
          </div>
        ) : error ? (
          <div className="text-center py-16 text-netflix-accent font-semibold">{error}</div>
        ) : movies.length > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pt-2">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Infinite Scroll Sentinel */}
            {hasMore && (
              <div ref={sentinelRef} className="flex justify-center items-center py-8">
                {isFetchingMore ? (
                  <div className="flex items-center space-x-2 text-netflix-text-secondary text-xs uppercase tracking-wider animate-pulse">
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
                    <span>Loading more titles...</span>
                  </div>
                ) : (
                  <span className="text-xs text-netflix-text-secondary">Scroll down to load more</span>
                )}
              </div>
            )}

            {!hasMore && (
              <div className="text-center py-8 text-netflix-text-secondary text-xs font-light">
                You've reached the end of the streaming catalog.
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-20 text-netflix-text-secondary font-light">
            No content available for this genre and type.
          </div>
        )}

      </div>
    </div>
  )
}
