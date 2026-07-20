import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { IoSearchOutline, IoNotificationsOutline, IoChevronDownOutline, IoMenu, IoClose } from 'react-icons/io5'
import Logo from '@/components/Logo'

export default function Navbar() {
  const { user, activeProfile, selectProfile, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [isScrolled, setIsScrolled] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Listen to scroll to apply blur overlay
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdowns on route changes
  useEffect(() => {
    setIsProfileOpen(false)
    setIsNotificationsOpen(false)
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const switchProfile = (profileId) => {
    selectProfile(profileId)
    setIsProfileOpen(false)
    navigate('/home')
  }

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Movies', path: '/genres?type=movie' },
    { name: 'TV Shows', path: '/genres?type=tv' },
    { name: 'My List', path: '/mylist' },
  ]

  const mockNotifications = [
    { id: 1, text: 'New Release: Oppenheimer is now streaming.', time: '2 hours ago', unread: true },
    { id: 2, text: 'Stranger Things: Season 5 production update.', time: '1 day ago', unread: false },
    { id: 3, text: 'Top 10: Watch Cyberpunk: Edgerunners today.', time: '2 days ago', unread: false },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isScrolled ? 'glass-nav shadow-premium' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        
        {/* LOGO & NAVIGATION */}
        <div className="flex items-center space-x-12">
          {/* Logo */}
          <Link
            to="/home"
            className="hover:opacity-90 transition-opacity"
          >
            <Logo className="h-6 md:h-7 w-auto select-none" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors hover:text-netflix-text-secondary ${
                    isActive ? 'text-white font-semibold' : 'text-netflix-text-secondary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* RIGHT CONTROLS */}
        <div className="flex items-center space-x-6 relative">
          
          {/* Search Icon */}
          <button
            onClick={() => navigate('/search')}
            aria-label="Search"
            className="text-2xl text-white cursor-pointer hover:text-netflix-primary transition-colors hover:scale-105"
          >
            <IoSearchOutline />
          </button>

          {/* Notification Icon & Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen)
                setIsProfileOpen(false)
              }}
              aria-label="Notifications"
              className="text-2xl text-white cursor-pointer hover:text-netflix-primary transition-colors relative hover:scale-105"
            >
              <IoNotificationsOutline />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-netflix-primary animate-ping" />
            </button>

            {/* Notification Dropdown Menu */}
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-3 w-80 glass rounded-xl shadow-premium py-2 text-sm z-50 animate-carousel-right">
                <div className="px-4 py-2 border-b border-netflix-border font-bold text-white flex justify-between items-center">
                  <span>Notifications</span>
                  <span className="text-xs text-netflix-primary">3 New</span>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {mockNotifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 hover:bg-netflix-card/50 transition-colors border-b border-netflix-border last:border-b-0 cursor-pointer flex flex-col space-y-1 ${
                        notif.unread ? 'border-l-2 border-l-netflix-primary' : ''
                      }`}
                    >
                      <p className="text-xs text-netflix-text leading-tight">{notif.text}</p>
                      <span className="text-[10px] text-netflix-text-secondary">{notif.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          {activeProfile && (
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileOpen(!isProfileOpen)
                  setIsNotificationsOpen(false)
                }}
                className="flex items-center space-x-2 focus:outline-none cursor-pointer"
              >
                <img
                  src={activeProfile.avatar}
                  alt={activeProfile.name}
                  className="w-8 h-8 rounded-md object-cover border border-netflix-border shadow-md"
                />
                <IoChevronDownOutline
                  className={`text-sm text-netflix-text-secondary transition-transform duration-300 ${
                    isProfileOpen ? 'rotate-180 text-white' : ''
                  }`}
                />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-56 glass rounded-xl shadow-premium py-2 text-sm z-50 animate-carousel-right">
                  {/* Switch profiles */}
                  <div className="px-2 pb-2 border-b border-netflix-border space-y-1">
                    <p className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest text-netflix-text-secondary">
                      Switch Profile
                    </p>
                    {user?.profiles
                      .filter((p) => p.id !== activeProfile.id)
                      .map((profile) => (
                        <button
                          key={profile.id}
                          onClick={() => switchProfile(profile.id)}
                          className="w-full flex items-center space-x-3 px-3 py-1.5 rounded-lg hover:bg-netflix-card/50 text-left transition-colors cursor-pointer"
                        >
                          <img
                            src={profile.avatar}
                            alt={profile.name}
                            className="w-6 h-6 rounded-md object-cover"
                          />
                          <span className="text-netflix-text text-xs">{profile.name}</span>
                        </button>
                      ))}
                  </div>

                  {/* Account options */}
                  <div className="py-1 px-2 border-b border-netflix-border space-y-0.5">
                    <Link
                      to="/profiles"
                      className="flex items-center px-3 py-2 rounded-lg hover:bg-netflix-card/50 text-netflix-text transition-colors"
                    >
                      Manage Profiles
                    </Link>
                    <Link
                      to="/profile"
                      className="flex items-center px-3 py-2 rounded-lg hover:bg-netflix-card/50 text-netflix-text transition-colors"
                    >
                      Account Dashboard
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center px-3 py-2 rounded-lg hover:bg-netflix-card/50 text-netflix-text transition-colors"
                    >
                      Settings
                    </Link>
                  </div>

                  {/* Logout */}
                  <div className="pt-1 px-2">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-lg text-netflix-accent hover:bg-netflix-accent/10 transition-colors font-semibold cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-3xl text-white cursor-pointer hover:text-netflix-primary transition-colors"
          >
            {isMobileMenuOpen ? <IoClose /> : <IoMenu />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass w-full py-4 px-6 space-y-4 border-t border-netflix-border animate-carousel-left">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-base font-semibold tracking-wide py-2 border-b border-netflix-border last:border-0 ${
                    isActive ? 'text-netflix-primary' : 'text-netflix-text'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
