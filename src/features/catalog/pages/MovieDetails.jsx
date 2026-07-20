import React, { useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { useMovieStore } from '@/features/catalog/store/useMovieStore'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useListStore } from '@/features/account/store/useListStore'
import { tmdbService } from '@/services/api'
import { DetailSkeleton } from '@/components/Skeleton'
import Button from '@/components/Button'
import MovieCard from '@/features/catalog/components/MovieCard'
import { IoPlay, IoAddOutline, IoCheckmarkOutline, IoStar } from 'react-icons/io5'

export default function MovieDetails() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const mediaType = searchParams.get('type') || 'movie'

  const { activeProfile } = useAuthStore()
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useListStore()
  const { selectedMovie, detailLoading, fetchMovieDetail, clearMovieDetail } = useMovieStore()

  useEffect(() => {
    fetchMovieDetail(parseInt(id), mediaType)
    window.scrollTo(0, 0)
    return () => clearMovieDetail()
  }, [id, mediaType, fetchMovieDetail, clearMovieDetail])

  if (detailLoading || !selectedMovie) {
    return <DetailSkeleton />
  }

  const { movie, cast, reviews, similar } = selectedMovie
  const isAdded = activeProfile ? isInWatchlist(activeProfile.id, movie.id) : false

  const handleWatchlist = () => {
    if (!activeProfile) return
    if (isAdded) {
      removeFromWatchlist(activeProfile.id, movie.id)
    } else {
      addToWatchlist(activeProfile.id, movie)
    }
  }

  const formatRuntime = (mins) => {
    if (!mins) return ''
    const hrs = Math.floor(mins / 60)
    const remMins = mins % 60
    return hrs > 0 ? `${hrs}h ${remMins}m` : `${remMins}m`
  }

  const releaseYear = movie.release_date 
    ? movie.release_date.split('-')[0] 
    : movie.first_air_date 
    ? movie.first_air_date.split('-')[0] 
    : 'N/A'

  const titleText = movie.title || movie.name

  return (
    <div className="bg-netflix-bg min-h-screen text-white select-none pb-20">
      
      {/* 1. LARGE HERO BACKDROP HEADER */}
      <div className="relative w-full h-[40vw] max-h-[600px] min-h-[300px]">
        <img
          src={tmdbService.getImageUrl(movie.backdrop_path, 'original')}
          alt={titleText}
          className="w-full h-full object-cover object-top brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-bg via-netflix-bg/40 to-transparent" />
      </div>

      {/* 2. DETAILS LAYOUT SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-20 md:-mt-32 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">
          {/* Movie Poster */}
          <div className="aspect-[2/3] w-full max-w-sm mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-premium border border-netflix-border/50">
            <img
              src={tmdbService.getImageUrl(movie.poster_path, 'w500')}
              alt={titleText}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Content */}
          <div className="md:col-span-2 space-y-6 text-left">
            <div className="space-y-2">
              {movie.tagline && (
                <span className="text-netflix-primary font-bold text-xs uppercase tracking-widest bg-netflix-primary/10 border border-netflix-primary/20 px-2.5 py-1 rounded-md">
                  {movie.tagline}
                </span>
              )}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight pt-1">
                {titleText}
              </h1>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-4 items-center text-sm font-semibold text-netflix-text-secondary">
              <span className="flex items-center space-x-1 text-yellow-400 border border-yellow-400/20 bg-yellow-400/10 px-2 py-0.5 rounded">
                <IoStar className="text-xs" />
                <span>{movie.vote_average.toFixed(1)}</span>
              </span>
              <span>{releaseYear}</span>
              {movie.runtime && <span>{formatRuntime(movie.runtime)}</span>}
              {movie.number_of_seasons && (
                <span>
                  {movie.number_of_seasons} Season{movie.number_of_seasons > 1 ? 's' : ''}
                </span>
              )}
              <span className="uppercase text-xs tracking-wider border border-netflix-border/60 px-1.5 py-0.2 rounded">
                HD
              </span>
            </div>

            {/* Overview */}
            <p className="text-base md:text-lg text-netflix-text-secondary font-light leading-relaxed">
              {movie.overview}
            </p>

            {/* Genres list */}
            {movie.genres && (
              <div className="flex flex-wrap gap-2 pt-1">
                {movie.genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-netflix-card border border-netflix-border"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center space-x-3 pt-3">
              <Button
                onClick={() => navigate(`/watch/${movie.id}?type=${mediaType}`)}
                variant="white"
                className="px-8 py-3 text-base shadow-lg font-bold"
                icon={IoPlay}
              >
                Play Trailer
              </Button>
              <Button
                onClick={handleWatchlist}
                variant="secondary"
                className={`px-8 py-3 rounded-lg text-base font-bold flex items-center shadow-lg active:scale-95 border ${
                  isAdded ? 'border-netflix-primary text-netflix-primary bg-netflix-primary/10' : ''
                }`}
                icon={isAdded ? IoCheckmarkOutline : IoAddOutline}
              >
                {isAdded ? 'In My List' : 'My List'}
              </Button>
            </div>
          </div>
        </div>

        {/* 3. CAST SECTION */}
        {cast.length > 0 && (
          <div className="space-y-4 text-left">
            <h2 className="text-2xl font-bold tracking-tight border-l-4 border-netflix-primary pl-3">
              Top Cast
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
              {cast.slice(0, 10).map((member) => (
                <div key={member.id} className="w-28 md:w-32 flex-shrink-0 space-y-2 text-center group">
                  <div className="aspect-square w-full rounded-xl overflow-hidden border border-netflix-border/50 shadow-md group-hover:border-netflix-primary transition-all duration-300">
                    <img
                      src={tmdbService.getImageUrl(member.profile_path, 'w300')}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="px-1">
                    <p className="text-xs font-bold text-white line-clamp-1">{member.name}</p>
                    <p className="text-[10px] text-netflix-text-secondary line-clamp-1">{member.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. REVIEWS SECTION */}
        {reviews.length > 0 && (
          <div className="space-y-4 text-left">
            <h2 className="text-2xl font-bold tracking-tight border-l-4 border-netflix-primary pl-3">
              Viewer Reviews
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="glass p-6 rounded-xl space-y-2 border border-netflix-border/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-full bg-netflix-primary flex items-center justify-center text-xs font-bold text-white uppercase shadow-glow">
                        {review.author[0]}
                      </span>
                      <span className="text-sm font-bold text-white">{review.author}</span>
                    </div>
                    {review.author_details.rating && (
                      <span className="flex items-center space-x-1 text-xs text-yellow-400 font-semibold">
                        <IoStar />
                        <span>{review.author_details.rating}/10</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs md:text-sm text-netflix-text-secondary leading-relaxed font-light line-clamp-3 hover:line-clamp-none transition-all duration-300 cursor-pointer">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. RECOMMENDATIONS */}
        {similar.length > 0 && (
          <div className="space-y-4 text-left">
            <h2 className="text-2xl font-bold tracking-tight border-l-4 border-netflix-primary pl-3">
              Similar Recommendations
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {similar.slice(0, 12).map((simMovie) => (
                <MovieCard key={simMovie.id} movie={simMovie} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
