import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useListStore } from '@/features/account/store/useListStore'
import { tmdbService } from '@/services/api'
import { toast } from 'react-hot-toast'
import Button from '@/components/Button'
import { IoCheckmarkCircle, IoTrendingUp, IoSettingsOutline, IoTrashOutline } from 'react-icons/io5'

export default function Profile() {
  const navigate = useNavigate()
  const { user, activeProfile, logout } = useAuthStore()
  const { getHistory, clearHistory, getWatchlist } = useListStore()
  
  const [selectedPlan, setSelectedPlan] = useState('Standard')

  const history = activeProfile ? getHistory(activeProfile.id) : []
  const watchlist = activeProfile ? getWatchlist(activeProfile.id) : []

  const handleLogout = () => {
    logout()
    navigate('/')
    toast.success('Signed out successfully.')
  }

  const handlePlanChange = (planName) => {
    setSelectedPlan(planName)
    toast.success(`Plan successfully updated to ${planName}!`)
  }

  const handleClearHistory = () => {
    if (!activeProfile) return
    clearHistory(activeProfile.id)
    toast.success('Watch history cleared.')
  }

  const plans = [
    { name: 'Basic', price: '$9.99/mo', resolution: '720p', screens: 1 },
    { name: 'Standard', price: '$15.49/mo', resolution: '1080p', screens: 2 },
    { name: 'Premium', price: '$22.99/mo', resolution: '4K + HDR', screens: 4, audio: 'Dolby Atmos' }
  ]

  return (
    <div className="bg-netflix-bg min-h-screen text-white select-none pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-10 text-left">
        
        {/* Page Header */}
        <div className="border-l-4 border-netflix-primary pl-3 md:pl-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
              Account Dashboard
            </h1>
            <p className="text-netflix-text-secondary text-xs md:text-sm font-light mt-1">
              Manage your membership subscription, profiles, and watch history.
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="md:self-end border-red-600/30 hover:bg-red-600/10 text-netflix-accent">
            Sign Out of Netflx
          </Button>
        </div>

        {/* 1. PROFILE DETAILS ROW */}
        <div className="glass p-6 md:p-8 rounded-2xl border border-netflix-border/50 flex flex-col md:flex-row gap-8 items-center">
          {activeProfile && (
            <img
              src={activeProfile.avatar}
              alt={activeProfile.name}
              className="w-24 h-24 rounded-xl object-cover border-2 border-netflix-primary shadow-glow"
            />
          )}
          <div className="flex-grow space-y-2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-black">{activeProfile?.name}</h2>
            <p className="text-netflix-text-secondary text-sm font-light">
              Primary account holder: <strong className="text-white font-medium">{user?.email}</strong>
            </p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
              <span className="px-3 py-1 rounded-md text-xs font-semibold bg-netflix-card border border-netflix-border">
                {watchlist.length} saved in Watchlist
              </span>
              <span className="px-3 py-1 rounded-md text-xs font-semibold bg-netflix-card border border-netflix-border">
                {history.length} watched titles
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <Button
              onClick={() => navigate('/profiles')}
              className="w-full flex items-center justify-center space-x-1"
            >
              <span>Manage Profiles</span>
            </Button>
            <Link
              to="/settings"
              className="w-full py-2.5 text-xs font-bold text-center rounded-lg border border-netflix-border hover:border-white text-white hover:bg-white/5 transition-all flex items-center justify-center space-x-1"
            >
              <IoSettingsOutline />
              <span>Settings</span>
            </Link>
          </div>
        </div>

        {/* 2. MEMBERSHIP SUBSCRIPTIONS TIER */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-tight border-l-4 border-netflix-primary pl-3">
            Subscription Plans
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const isActive = selectedPlan === plan.name
              return (
                <div
                  key={plan.name}
                  onClick={() => handlePlanChange(plan.name)}
                  className={`glass p-6 rounded-2xl border text-left flex flex-col justify-between space-y-6 cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:shadow-premium ${
                    isActive 
                      ? 'border-netflix-primary bg-netflix-primary/5 shadow-glow/10' 
                      : 'border-netflix-border/50 hover:border-white/30'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg font-bold text-white uppercase tracking-wider">{plan.name}</h4>
                      {isActive && (
                        <span className="text-netflix-primary text-xl shadow-glow">
                          <IoCheckmarkCircle />
                        </span>
                      )}
                    </div>
                    <p className="text-3xl font-black text-white">{plan.price}</p>
                  </div>

                  <div className="border-t border-netflix-border/30 pt-4 space-y-2 text-xs font-light text-netflix-text-secondary">
                    <div className="flex justify-between">
                      <span>Video Quality</span>
                      <strong className="text-white font-medium">{plan.resolution}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Simultaneous Screens</span>
                      <strong className="text-white font-medium">{plan.screens}</strong>
                    </div>
                    {plan.audio && (
                      <div className="flex justify-between">
                        <span>Audio Sound</span>
                        <strong className="text-white font-medium">{plan.audio}</strong>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 3. WATCH HISTORY LIST */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-netflix-border/30 pb-2">
            <h3 className="text-xl font-bold tracking-tight border-l-4 border-netflix-primary pl-3">
              Watch History Logs
            </h3>
            {history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="text-xs text-netflix-accent font-semibold hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <IoTrashOutline />
                <span>Clear Logs</span>
              </button>
            )}
          </div>
          
          {history.length > 0 ? (
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
              {history.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => navigate(`/movie/${movie.id}?type=${movie.media_type || 'movie'}`)}
                  className="w-40 md:w-48 flex-shrink-0 relative rounded-lg overflow-hidden group cursor-pointer border border-netflix-border/50"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={tmdbService.getImageUrl(movie.backdrop_path, 'w500')}
                      alt={movie.title || movie.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[10px] font-bold text-white truncate w-full">
                      {movie.title || movie.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-netflix-text-secondary font-light text-sm border border-dashed border-netflix-border/40 rounded-xl">
              No viewing history logged.
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
