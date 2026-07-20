import { useNavigate } from 'react-router-dom'
import { IoPlay, IoInformationCircleOutline } from 'react-icons/io5'
import { tmdbService } from '@/services/api'
import Button from '@/components/Button'

export default function HeroBanner({ movie, onInfoClick }) {
  const navigate = useNavigate()
  if (!movie) return null

  const handlePlay = () => {
    navigate(`/watch/${movie.id}?type=${movie.media_type || 'movie'}`)
  }

  const handleInfo = () => {
    if (onInfoClick) {
      onInfoClick(movie)
    } else {
      navigate(`/movie/${movie.id}?type=${movie.media_type || 'movie'}`)
    }
  }

  const titleText = movie.title || movie.name
  const releaseYear = movie.release_date 
    ? movie.release_date.split('-')[0] 
    : movie.first_air_date 
    ? movie.first_air_date.split('-')[0] 
    : ''

  return (
    <div className="relative w-full h-[56.25vw] max-h-[750px] min-h-[450px] bg-netflix-bg overflow-hidden flex items-end">
      
      {/* Backdrop Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={tmdbService.getImageUrl(movie.backdrop_path, 'original')}
          alt={titleText}
          className="w-full h-full object-cover object-top scale-105 animate-[pulse_6s_infinite_alternate]"
        />
        {/* Gradients to darken and overlay */}
        <div className="absolute inset-0 bg-black/30 z-10" />
        <div className="absolute inset-0 gradient-hero-v z-10" />
        <div className="absolute inset-0 gradient-overlay-h z-10 hidden md:block" />
      </div>

      {/* Hero Movie Content */}
      <div className="relative z-20 max-w-4xl px-4 md:px-12 pb-16 md:pb-24 space-y-4 md:space-y-6 text-left select-none">
        
        {/* Tags */}
        <div className="flex items-center space-x-3 text-xs md:text-sm font-semibold tracking-wider text-netflix-primary">
          <span className="uppercase tracking-widest border border-netflix-primary px-1.5 py-0.2 rounded">
            N Original
          </span>
          <span className="text-white">•</span>
          <span className="text-white">{releaseYear}</span>
          <span className="text-white">•</span>
          <span className="text-white border border-netflix-border/50 px-1 py-0.2 rounded-[3px] text-[10px]">
            HD
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          {titleText}
        </h1>

        {/* Overview */}
        <p className="text-sm md:text-base lg:text-lg text-netflix-text-secondary max-w-2xl font-light leading-relaxed drop-shadow-sm line-clamp-3 md:line-clamp-4">
          {movie.overview}
        </p>

        {/* Buttons */}
        <div className="flex items-center space-x-3 pt-2">
          <Button
            onClick={handlePlay}
            variant="white"
            className="px-6 md:px-8 py-3 text-sm md:text-base shadow-lg font-bold"
            icon={IoPlay}
          >
            Play
          </Button>
          <Button
            onClick={handleInfo}
            variant="secondary"
            className="px-6 md:px-8 py-3 rounded-lg text-sm md:text-base font-bold flex items-center shadow-lg active:scale-95"
            icon={IoInformationCircleOutline}
          >
            More Info
          </Button>
        </div>
      </div>
    </div>
  )
}
