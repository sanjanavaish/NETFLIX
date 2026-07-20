import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IoPlay, IoAddOutline, IoCheckmarkOutline, IoInformationOutline } from 'react-icons/io5'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useListStore } from '@/features/account/store/useListStore'
import { tmdbService } from '@/services/api'

const GENRE_MAP = {
  28: 'Action', 35: 'Comedy', 18: 'Drama', 27: 'Horror',
  10749: 'Romance', 878: 'Sci-Fi', 16: 'Anime', 99: 'Documentary',
  10759: 'Action & Adventure', 10765: 'Sci-Fi & Fantasy'
}

export default function MovieCard({ movie, onInfoClick }) {
  const navigate = useNavigate()
  const { activeProfile } = useAuthStore()
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useListStore()
  
  const isAdded = activeProfile ? isInWatchlist(activeProfile.id, movie.id) : false

  const handleWatchlist = (e) => {
    e.stopPropagation()
    if (!activeProfile) return
    if (isAdded) {
      removeFromWatchlist(activeProfile.id, movie.id)
    } else {
      addToWatchlist(activeProfile.id, movie)
    }
  }

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-green-400 border-green-500/30 bg-green-500/10'
    if (rating >= 6) return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10'
    return 'text-red-400 border-red-500/30 bg-red-500/10'
  }

  const releaseYear = movie.release_date 
    ? movie.release_date.split('-')[0] 
    : movie.first_air_date 
    ? movie.first_air_date.split('-')[0] 
    : 'N/A'

  const titleText = movie.title || movie.name

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.05 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative bg-netflix-card rounded-lg overflow-hidden border border-netflix-border/50 shadow-md cursor-pointer select-none"
      onClick={() => navigate(`/movie/${movie.id}?type=${movie.media_type || 'movie'}`)}
    >
      {/* Poster Image */}
      <div className="aspect-[2/3] w-full relative overflow-hidden">
        <img
          src={tmdbService.getImageUrl(movie.poster_path, 'w500')}
          alt={titleText}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
      </div>

      {/* Hover Information overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20 flex flex-col space-y-2">
        <h3 className="font-bold text-sm tracking-tight text-white leading-tight line-clamp-1">
          {titleText}
        </h3>

        {/* Quick action buttons */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex space-x-2">
            {/* Play */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                navigate(`/watch/${movie.id}?type=${movie.media_type || 'movie'}`)
              }}
              className="p-1.5 rounded-full bg-white text-black hover:bg-netflix-primary hover:text-white transition-colors cursor-pointer"
            >
              <IoPlay className="text-sm" />
            </button>
            {/* Watchlist toggle */}
            <button
              onClick={handleWatchlist}
              className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                isAdded ? 'border-netflix-primary bg-netflix-primary/10 text-netflix-primary' : 'border-white/60 text-white hover:border-white hover:bg-white/10'
              }`}
            >
              {isAdded ? <IoCheckmarkOutline className="text-sm" /> : <IoAddOutline className="text-sm" />}
            </button>
          </div>

          {/* More details info */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (onInfoClick) {
                onInfoClick(movie)
              } else {
                navigate(`/movie/${movie.id}?type=${movie.media_type || 'movie'}`)
              }
            }}
            className="p-1.5 rounded-full border border-white/60 text-white hover:border-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <IoInformationOutline className="text-sm" />
          </button>
        </div>

        {/* Specs row */}
        <div className="flex items-center space-x-2 text-[10px] text-netflix-text-secondary font-semibold pt-1">
          <span className={`px-1.5 py-0.5 rounded border font-bold ${getRatingColor(movie.vote_average)}`}>
            {movie.vote_average.toFixed(1)}
          </span>
          <span>{releaseYear}</span>
          {movie.media_type && (
            <span className="uppercase border border-netflix-border/50 px-1 py-0.2 rounded-[3px] text-[8px]">
              {movie.media_type}
            </span>
          )}
        </div>

        {/* Genre row */}
        <div className="text-[9px] text-netflix-text-secondary line-clamp-1">
          {movie.genre_ids.slice(0, 3).map((id) => GENRE_MAP[id] || 'Other').join(' • ')}
        </div>
      </div>
    </motion.div>
  )
}
