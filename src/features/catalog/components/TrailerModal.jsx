import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IoClose, IoPlay, IoAddOutline, IoCheckmarkOutline, IoArrowForwardOutline } from 'react-icons/io5'
import { useListStore } from '@/features/account/store/useListStore'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { tmdbService } from '@/services/api'
import Button from '@/components/Button'

const SAMPLE_VIDEOS = [
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4'
]

export default function TrailerModal({ movie, onClose }) {
  const navigate = useNavigate()
  const { activeProfile } = useAuthStore()
  const { getWatchlist, addToWatchlist, removeFromWatchlist } = useListStore()

  if (!movie) return null

  const isTv = movie.media_type === 'tv' || !!movie.first_air_date
  const mediaType = isTv ? 'tv' : 'movie'
  const titleText = movie.title || movie.name
  const releaseYear = (movie.release_date || movie.first_air_date || '').split('-')[0] || 'N/A'
  
  const watchlist = activeProfile ? getWatchlist(activeProfile.id) : []
  const inWatchlist = watchlist.some((item) => item.id === movie.id)

  const handleWatchlist = (e) => {
    e.stopPropagation()
    if (!activeProfile) return
    if (inWatchlist) {
      removeFromWatchlist(activeProfile.id, movie.id)
    } else {
      addToWatchlist(activeProfile.id, movie)
    }
  }

  const handlePlay = () => {
    navigate(`/watch/${movie.id}?type=${mediaType}`)
    onClose()
  }

  const handleGoDetails = () => {
    navigate(`/movie/${movie.id}?type=${mediaType}`)
    onClose()
  }

  // Pick video source
  const videoIndex = movie.id % SAMPLE_VIDEOS.length
  const videoUrl = SAMPLE_VIDEOS[videoIndex]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop shadow overlay */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative z-10 w-full max-w-2xl bg-netflix-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
      >
        
        {/* Video Player Header */}
        <div className="relative aspect-[16/9] w-full bg-black">
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Black gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-netflix-card via-transparent to-black/40 z-10" />

          {/* Close floating button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 border border-white/10 hover:bg-black hover:border-white text-white cursor-pointer transition-colors duration-200"
          >
            <IoClose className="text-xl" />
          </button>
        </div>

        {/* Details section */}
        <div className="p-6 md:p-8 space-y-6 text-left">
          
          {/* Title and stats */}
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">{titleText}</h2>
            <div className="flex items-center space-x-3 text-xs md:text-sm font-semibold text-netflix-text-secondary">
              <span className="text-green-500 font-bold">{Math.floor((movie.vote_average || 7.5) * 10)}% Match</span>
              <span>{releaseYear}</span>
              <span className="uppercase text-[10px] tracking-wider border border-white/20 px-1.5 py-0.2 rounded font-bold">HD</span>
            </div>
          </div>

          {/* Synopsis */}
          <p className="text-sm md:text-base text-netflix-text-secondary leading-relaxed font-light line-clamp-3">
            {movie.overview || 'No description summary available.'}
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 items-center pt-2">
            <Button
              onClick={handlePlay}
              variant="white"
              className="px-6 py-2.5 text-sm"
              icon={IoPlay}
            >
              Play
            </Button>
            
            <button
              onClick={handleWatchlist}
              className="p-3 rounded-full border border-white/30 hover:border-white text-white hover:bg-white/5 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              {inWatchlist ? <IoCheckmarkOutline className="text-lg" /> : <IoAddOutline className="text-lg" />}
            </button>

            <Button
              onClick={handleGoDetails}
              variant="secondary"
              className="px-6 py-2.5 text-sm ml-auto"
              icon={IoArrowForwardOutline}
              iconPosition="right"
            >
              More Details
            </Button>
          </div>

        </div>

      </motion.div>
    </div>
  )
}
