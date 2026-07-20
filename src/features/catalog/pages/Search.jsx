import React, { useState, useEffect } from 'react'
import { tmdbService } from '@/services/api'
import MovieCard from '@/features/catalog/components/MovieCard'
import { RowSkeleton } from '@/components/Skeleton'
import { IoSearchOutline, IoCloseOutline, IoTrendingUpSharp } from 'react-icons/io5'

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Local storage recent searches state
  const [recentSearches, setRecentSearches] = useState([])

  // Load recent searches on mount
  useEffect(() => {
    const saved = localStorage.getItem('netflx-recent-searches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // Debounced search trigger
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setLoading(false)
      return
    }

    setLoading(true)
    const delayDebounce = setTimeout(async () => {
      try {
        const data = await tmdbService.search(query)
        setResults(data)
        setError(null)
        setLoading(false)
      } catch (err) {
        setError(err.message || 'Failed to search movies')
        setLoading(false)
      }
    }, 450)

    return () => clearTimeout(delayDebounce)
  }, [query])

  const saveRecentSearch = (searchQuery) => {
    const trimmed = searchQuery.trim()
    if (!trimmed) return
    
    // De-duplicate and add to front of list
    const updated = [trimmed, ...recentSearches.filter((q) => q !== trimmed)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('netflx-recent-searches', JSON.stringify(updated))
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    saveRecentSearch(query)
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('netflx-recent-searches')
  }

  const popularSearches = [
    'Stranger Things',
    'Oppenheimer',
    'Interstellar',
    'Wednesday',
    'Edgerunners',
  ]

  return (
    <div className="bg-netflix-bg min-h-screen text-white select-none pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* 1. SEARCH INPUT BAR */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-2xl mx-auto z-10">
          <div className="flex items-center bg-netflix-card border border-netflix-border/50 rounded-xl px-5 py-4 focus-within:border-netflix-primary transition-colors shadow-lg">
            <IoSearchOutline className="text-2xl text-netflix-text-secondary mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by titles, genres, or descriptions..."
              className="flex-grow bg-transparent text-white placeholder-netflix-text-secondary/50 focus:outline-none text-base"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-2xl text-netflix-text-secondary hover:text-white cursor-pointer transition-colors"
              >
                <IoCloseOutline />
              </button>
            )}
          </div>
        </form>

        {/* 2. INITIAL EMPTY STATE (Recent & Popular searches) */}
        {!query.trim() && (
          <div className="max-w-xl mx-auto space-y-8 pt-6 text-left">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-netflix-border/30 pb-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-netflix-text-secondary">
                    Recent Searches
                  </h3>
                  <button
                    onClick={clearRecentSearches}
                    className="text-xs text-netflix-accent hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((q) => (
                    <button
                      key={q}
                      onClick={() => setQuery(q)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-netflix-card border border-netflix-border hover:border-white transition-colors cursor-pointer text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 border-b border-netflix-border/30 pb-2">
                <IoTrendingUpSharp className="text-netflix-primary text-sm" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-netflix-text-secondary">
                  Popular Searches
                </h3>
              </div>
              <div className="flex flex-col space-y-1">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term)
                      saveRecentSearch(term)
                    }}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-netflix-card/50 text-sm text-white font-medium hover:text-netflix-primary transition-all flex items-center justify-between cursor-pointer border border-transparent hover:border-netflix-border/20"
                  >
                    <span>{term}</span>
                    <span className="text-xs text-netflix-text-secondary font-light">Watch Now</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. LOADING & RESULTS GRID */}
        {query.trim() && (
          <div className="space-y-6 text-left">
            <h2 className="text-lg md:text-2xl font-bold tracking-tight pl-1 border-l-4 border-netflix-primary">
              Search Results for "{query}"
            </h2>

            {loading ? (
              <div className="-mx-4 md:-mx-8">
                <RowSkeleton count={6} />
              </div>
            ) : error ? (
              <div className="text-center py-12 text-netflix-accent font-semibold">{error}</div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 pt-2">
                {results.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              // Empty search results
              <div className="text-center py-20 space-y-4 max-w-md mx-auto">
                <span className="text-5xl block animate-bounce">🔍</span>
                <h3 className="text-xl font-bold">No matches found</h3>
                <p className="text-netflix-text-secondary text-sm leading-relaxed">
                  We couldn't find any movies or TV shows matching "{query}". Try checking the spelling or search for popular terms like "Stranger Things" or "Interstellar".
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
