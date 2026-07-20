import React, { useRef, useState, useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useListStore } from '@/features/account/store/useListStore'
import { tmdbService } from '@/services/api'
import Loader from '@/components/Loader'
import { 
  IoPlay, IoPause, IoVolumeHigh, IoVolumeMute, 
  IoExpand, IoArrowBack, IoPlaySkipForward, 
  IoVideocamOutline, IoChevronForward, IoChevronBack 
} from 'react-icons/io5'

const SAMPLE_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
]

const MOCK_SUBTITLES = [
  { start: 2, end: 5, text: '[Music playing]' },
  { start: 6, end: 10, text: 'Welcome to this Netflx Original presentation.' },
  { start: 11, end: 16, text: 'Prepare yourself for an immersive cinematic journey.' },
  { start: 17, end: 22, text: 'All assets and code are running in high fidelity.' },
  { start: 45, end: 49, text: 'You skipped the introduction. Story starts now.' }
]

export default function Watch() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const mediaType = searchParams.get('type') || 'movie'

  const { activeProfile } = useAuthStore()
  const { addToHistory, getSimilar } = useListStore()

  // Video and details states
  const [movie, setMovie] = useState(null)
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(true)
  const [videoUrl, setVideoUrl] = useState('')

  // HTML5 Video Player state
  const videoRef = useRef(null)
  const playerContainerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [showIntroButton, setShowIntroButton] = useState(false)
  const [showSubtitles, setShowSubtitles] = useState(true)
  const [currentSubtitle, setCurrentSubtitle] = useState('')
  const [showNextCountdown, setShowNextCountdown] = useState(false)
  const [countdown, setCountdown] = useState(10)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // Fetch movie details and similar movies on mount
  useEffect(() => {
    const fetchWatchData = async () => {
      setLoading(true)
      try {
        const details = await tmdbService.getDetails(parseInt(id), mediaType)
        const recs = await tmdbService.getSimilar(parseInt(id), mediaType)
        setMovie(details)
        setSimilar(recs)
        
        // Pick a video URL based on ID
        const index = parseInt(id) % SAMPLE_VIDEOS.length
        setVideoUrl(SAMPLE_VIDEOS[index])

        // Add to user continue watching history
        if (activeProfile) {
          addToHistory(activeProfile.id, details)
        }
      } catch (err) {
        console.error('Failed to load video metadata', err)
      } finally {
        setLoading(false)
      }
    }
    fetchWatchData()
  }, [id, mediaType])

  // Mouse idle timer to auto-hide player controls
  useEffect(() => {
    let timeout
    const handleMouseMove = () => {
      setShowControls(true)
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        if (isPlaying) {
          setShowControls(false)
        }
      }, 3500)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timeout)
    }
  }, [isPlaying])

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!videoRef.current) return
      const key = e.key.toLowerCase()

      // Avoid triggering hotkeys if typing in inputs (though there are no inputs on this screen)
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
        return
      }

      if (key === ' ' || key === 'k') {
        e.preventDefault()
        handlePlayPause()
      } else if (key === 'arrowright') {
        e.preventDefault()
        videoRef.current.currentTime += 10
      } else if (key === 'arrowleft') {
        e.preventDefault()
        videoRef.current.currentTime -= 10
      } else if (key === 'f') {
        e.preventDefault()
        toggleFullscreen()
      } else if (key === 'm') {
        e.preventDefault()
        toggleMute()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPlaying, volume, isMuted])

  // Monitor time update events (Skip Intro, Subtitles, and Next Episode alerts)
  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    const current = videoRef.current.currentTime
    setCurrentTime(current)

    // 1. Skip Intro Toggle (between 5s and 20s)
    if (current >= 5 && current <= 20) {
      setShowIntroButton(true)
    } else {
      setShowIntroButton(false)
    }

    // 2. Subtitles Synchronizer
    const activeSub = MOCK_SUBTITLES.find(
      (sub) => current >= sub.start && current <= sub.end
    )
    setCurrentSubtitle(activeSub ? activeSub.text : '')

    // 3. Next Episode Countdown Trigger (last 15 seconds)
    const timeLeft = duration - current
    if (timeLeft > 0 && timeLeft <= 15 && similar.length > 0) {
      setShowNextCountdown(true)
    } else {
      setShowNextCountdown(false)
    }
  }

  // Next countdown timer ticking
  useEffect(() => {
    let interval
    if (showNextCountdown && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1)
      }, 1000)
    } else if (countdown === 0 && similar.length > 0) {
      playNextTitle()
    }
    return () => clearInterval(interval)
  }, [showNextCountdown, countdown])

  const playNextTitle = () => {
    const nextMovie = similar[0]
    setShowNextCountdown(false)
    setCountdown(10)
    navigate(`/watch/${nextMovie.id}?type=${nextMovie.media_type || 'movie'}`)
  }

  const handlePlayPause = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const handleScrub = (e) => {
    if (!videoRef.current) return
    const seekTime = parseFloat(e.target.value)
    videoRef.current.currentTime = seekTime
    setCurrentTime(seekTime)
  }

  const handleVolumeChange = (e) => {
    if (!videoRef.current) return
    const vol = parseFloat(e.target.value)
    videoRef.current.volume = vol
    setVolume(vol)
    setIsMuted(vol === 0)
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    const nextMute = !isMuted
    videoRef.current.muted = nextMute
    setIsMuted(nextMute)
  }

  const handleSkipIntro = () => {
    if (!videoRef.current) return
    videoRef.current.currentTime = 45 // Seek past intro
    setShowIntroButton(false)
  }

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    return hrs > 0 
      ? `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`
      : `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  if (loading) {
    return <Loader />
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex overflow-hidden">
      
      {/* MAIN PLAYER AREA */}
      <div 
        ref={playerContainerRef}
        className="relative flex-grow h-full bg-black flex justify-center items-center group/player"
      >
        <video
          ref={videoRef}
          src={videoUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={() => setDuration(videoRef.current.duration)}
          onClick={handlePlayPause}
          className="w-full h-full object-contain cursor-pointer"
        />

        {/* 1. MOCK SUBTITLES RENDERER */}
        {showSubtitles && currentSubtitle && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 text-white text-base md:text-xl font-medium tracking-wide rounded-md pointer-events-none select-none z-30 shadow-md">
            {currentSubtitle}
          </div>
        )}

        {/* 2. SKIP INTRO BUTTON */}
        {showIntroButton && (
          <button
            onClick={handleSkipIntro}
            className="absolute bottom-28 right-8 z-30 px-6 py-3 bg-white text-black font-bold tracking-wider rounded-md border border-black/10 flex items-center space-x-2 shadow-premium hover:bg-netflix-primary hover:text-white transition-colors cursor-pointer select-none active:scale-95"
          >
            <span>Skip Intro</span>
            <IoPlaySkipForward />
          </button>
        )}

        {/* 3. NEXT EPISODE COUNTDOWN OVERLAY */}
        {showNextCountdown && (
          <div className="absolute bottom-28 right-8 z-30 glass p-5 rounded-xl border-netflix-primary/30 max-w-sm flex items-center space-x-4 shadow-premium animate-carousel-right select-none">
            <div className="w-12 h-12 rounded-full border-4 border-netflix-primary border-t-transparent animate-spin flex items-center justify-center font-bold text-sm text-white">
              {countdown}
            </div>
            <div className="text-left">
              <p className="text-[10px] text-netflix-primary uppercase font-bold tracking-wider">Next up</p>
              <h4 className="text-sm font-bold text-white line-clamp-1">
                {similar[0]?.title || similar[0]?.name}
              </h4>
              <button
                onClick={playNextTitle}
                className="text-xs text-netflix-text-secondary hover:text-white flex items-center space-x-0.5 mt-1 cursor-pointer"
              >
                <span>Play Now</span>
                <IoChevronForward />
              </button>
            </div>
          </div>
        )}

        {/* 4. PLAYER CONTROL BAR (Fades in/out) */}
        <div 
          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/70 flex flex-col justify-between p-6 z-20 transition-opacity duration-300 pointer-events-none ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Top Bar (Back button & title details) */}
          <div className="flex items-center space-x-4 pointer-events-auto">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer transition-colors"
            >
              <IoArrowBack className="text-2xl" />
            </button>
            <div className="text-left">
              <h2 className="text-lg md:text-xl font-bold tracking-tight text-white leading-tight">
                {movie?.title || movie?.name}
              </h2>
              <p className="text-[10px] uppercase font-bold tracking-widest text-netflix-text-secondary">
                Now Streaming
              </p>
            </div>
          </div>

          {/* Bottom Bar Controls */}
          <div className="w-full space-y-4 pointer-events-auto">
            
            {/* Timeline scrubber bar */}
            <div className="flex items-center space-x-3 text-xs font-semibold">
              <span>{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                onChange={handleScrub}
                className="flex-grow h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-netflix-primary"
              />
              <span>{formatTime(duration)}</span>
            </div>

            {/* Playbacks and utilities */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-6">
                
                {/* Play/Pause */}
                <button
                  onClick={handlePlayPause}
                  className="text-3xl text-white cursor-pointer hover:text-netflix-primary transition-colors hover:scale-105"
                >
                  {isPlaying ? <IoPause /> : <IoPlay />}
                </button>

                {/* Volume bar */}
                <div className="flex items-center space-x-2 group/volume">
                  <button
                    onClick={toggleMute}
                    className="text-2xl text-white cursor-pointer hover:text-netflix-primary transition-colors"
                  >
                    {isMuted || volume === 0 ? <IoVolumeMute /> : <IoVolumeHigh />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-0 group-hover/volume:w-20 transition-all duration-300 h-1 rounded bg-white/30 appearance-none cursor-pointer accent-netflix-primary"
                  />
                </div>

                {/* Subtitles toggle */}
                <button
                  onClick={() => setShowSubtitles(!showSubtitles)}
                  className={`text-xs font-bold px-2 py-1 border rounded cursor-pointer transition-colors ${
                    showSubtitles ? 'border-netflix-primary bg-netflix-primary/10 text-netflix-primary' : 'border-white/50 text-white/50 hover:border-white hover:text-white'
                  }`}
                >
                  CC
                </button>
              </div>

              <div className="flex items-center space-x-4">
                {/* Collapse Sidebar trigger */}
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="text-xl text-white cursor-pointer hover:text-netflix-primary transition-colors"
                  title="Toggle Recommendations"
                >
                  <IoVideocamOutline />
                </button>

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  className="text-2xl text-white cursor-pointer hover:text-netflix-primary transition-colors hover:scale-105"
                >
                  <IoExpand />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* COLLAPSIBLE RECOMMENDATION SIDEBAR */}
      {isSidebarOpen && similar.length > 0 && (
        <div className="w-80 h-full bg-netflix-surface border-l border-netflix-border/50 flex flex-col z-30 select-none animate-carousel-left">
          <div className="p-4 border-b border-netflix-border/50 flex justify-between items-center bg-black/20">
            <h3 className="font-bold text-sm tracking-tight text-white flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-netflix-primary" />
              <span>More Like This</span>
            </h3>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-netflix-text-secondary hover:text-white cursor-pointer"
            >
              <IoChevronForward className="text-lg" />
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {similar.slice(0, 8).map((simMovie) => {
              const simTitle = simMovie.title || simMovie.name
              return (
                <div
                  key={simMovie.id}
                  onClick={() => {
                    navigate(`/watch/${simMovie.id}?type=${simMovie.media_type || 'movie'}`)
                  }}
                  className="group flex gap-3 p-2 rounded-lg hover:bg-netflix-card/50 transition-all border border-transparent hover:border-netflix-border/10 cursor-pointer"
                >
                  <div className="w-16 aspect-[2/3] rounded overflow-hidden flex-shrink-0">
                    <img
                      src={tmdbService.getImageUrl(simMovie.poster_path, 'w300')}
                      alt={simTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="text-left flex flex-col justify-center space-y-1">
                    <h4 className="text-xs font-bold text-white line-clamp-1 group-hover:text-netflix-primary transition-colors">
                      {simTitle}
                    </h4>
                    <p className="text-[10px] text-netflix-text-secondary line-clamp-2 leading-tight">
                      {simMovie.overview}
                    </p>
                    <span className="text-[9px] text-yellow-400 font-bold">
                      ★ {simMovie.vote_average.toFixed(1)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Open sidebar handle when closed */}
      {!isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-netflix-surface border-l border-y border-netflix-border/50 py-3 px-1 rounded-l-md text-white hover:text-netflix-primary z-40 transition-colors cursor-pointer"
        >
          <IoChevronBack className="text-sm" />
        </button>
      )}

    </div>
  )
}
