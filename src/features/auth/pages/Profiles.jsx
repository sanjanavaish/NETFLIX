import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { IoPencilSharp, IoAddOutline, IoTrashOutline } from 'react-icons/io5'
import { useAuthStore, DEFAULT_AVATARS } from '@/features/auth/store/useAuthStore'
import { toast } from 'react-hot-toast'
import Button from '@/components/Button'
import Input from '@/components/Input'
import Logo from '@/components/Logo'

export default function Profiles() {
  const { user, selectProfile, addProfile, updateProfile, deleteProfile } = useAuthStore()
  const navigate = useNavigate()

  const [isManageMode, setIsManageMode] = useState(false)
  const [editingProfile, setEditingProfile] = useState(null) // holds profile object being edited
  const [isAddingProfile, setIsAddingProfile] = useState(false)
  
  // Local form states
  const [profileName, setProfileName] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('')

  // PIN lock states
  const [pinPromptProfile, setPinPromptProfile] = useState(null)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState(false)

  const handleSelect = (profileId) => {
    const profile = user?.profiles.find((p) => p.id === profileId)
    if (!profile) return

    if (isManageMode) {
      setEditingProfile(profile)
      setProfileName(profile.name)
      setSelectedAvatar(profile.avatar)
    } else {
      if (profile.pin) {
        setPinPromptProfile(profile)
        setPinInput('')
        setPinError(false)
      } else {
        selectProfile(profileId)
        navigate('/home')
      }
    }
  }

  const handlePinKeyPress = (digit) => {
    if (pinInput.length >= 4) return
    const newPin = pinInput + digit
    setPinInput(newPin)

    if (newPin.length === 4) {
      if (newPin === pinPromptProfile.pin) {
        setTimeout(() => {
          selectProfile(pinPromptProfile.id)
          setPinPromptProfile(null)
          navigate('/home')
          toast.success(`Welcome back, ${pinPromptProfile.name}!`)
        }, 200)
      } else {
        setPinError(true)
        setTimeout(() => {
          setPinError(false)
          setPinInput('')
          toast.error('Incorrect PIN. Please try again.')
        }, 500)
      }
    }
  }

  const handlePinBackspace = () => {
    setPinInput((prev) => prev.slice(0, -1))
  }

  // Keyboard support for PIN entry
  useEffect(() => {
    if (!pinPromptProfile) return

    const handleKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        handlePinKeyPress(e.key)
      } else if (e.key === 'Backspace') {
        handlePinBackspace()
      } else if (e.key === 'Escape') {
        setPinPromptProfile(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pinPromptProfile, pinInput])

  const handleSaveEdit = (e) => {
    e.preventDefault()
    if (!profileName.trim()) return
    updateProfile(editingProfile.id, profileName, selectedAvatar)
    setEditingProfile(null)
  }

  const handleSaveAdd = (e) => {
    e.preventDefault()
    if (!profileName.trim()) return
    addProfile(profileName, selectedAvatar)
    setIsAddingProfile(false)
    setProfileName('')
    setSelectedAvatar('')
  }

  const handleDelete = (profileId) => {
    deleteProfile(profileId)
    setEditingProfile(null)
  }

  const openAddProfileForm = () => {
    setIsAddingProfile(true)
    setProfileName('')
    setSelectedAvatar(DEFAULT_AVATARS[user.profiles.length % DEFAULT_AVATARS.length])
  }

  return (
    <div className="min-h-screen bg-netflix-bg text-white flex flex-col justify-center items-center p-6 relative select-none">
      
      {/* HEADER LOGO */}
      <div className="absolute top-6 left-6 md:left-12">
        <Logo className="h-6 md:h-8 w-auto text-white select-none" />
      </div>

      <div className="max-w-4xl w-full text-center space-y-10 z-10">
        <AnimatePresence mode="wait">
          
          {/* 1. EDIT PROFILE SCREEN */}
          {editingProfile && (
            <motion.div
              key="edit"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md mx-auto space-y-6 text-left"
            >
              <h2 className="text-4xl font-bold tracking-tight text-center text-white">
                Edit Profile
              </h2>
              
              <form onSubmit={handleSaveEdit} className="glass p-6 md:p-8 rounded-2xl space-y-6">
                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <img
                    src={selectedAvatar}
                    alt="Selected Avatar"
                    className="w-20 h-20 rounded-lg object-cover border-2 border-netflix-primary shadow-glow"
                  />
                  <div className="flex-grow space-y-2 w-full">
                    <Input
                      label="Profile Name"
                      placeholder="Enter profile name"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Avatar Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-netflix-text-secondary tracking-wide uppercase">
                    Choose Avatar
                  </label>
                  <div className="flex gap-3 overflow-x-auto py-2">
                    {DEFAULT_AVATARS.map((avatar) => (
                      <button
                        key={avatar}
                        type="button"
                        onClick={() => setSelectedAvatar(avatar)}
                        className={`w-12 h-12 rounded-md overflow-hidden flex-shrink-0 border-2 cursor-pointer transition-all ${
                          selectedAvatar === avatar ? 'border-netflix-primary scale-110 shadow-glow' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={avatar} alt="Avatar option" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex justify-between items-center pt-2 gap-3">
                  <div className="flex space-x-2">
                    <Button type="submit">Save</Button>
                    <Button variant="outline" onClick={() => setEditingProfile(null)}>
                      Cancel
                    </Button>
                  </div>
                  {user.profiles.length > 1 && (
                    <Button
                      variant="outline"
                      className="border-red-600/30 hover:border-netflix-accent text-netflix-accent hover:bg-netflix-accent/10 px-3"
                      onClick={() => handleDelete(editingProfile.id)}
                    >
                      <IoTrashOutline className="text-lg" />
                    </Button>
                  )}
                </div>
              </form>
            </motion.div>
          )}

          {/* 2. ADD PROFILE SCREEN */}
          {isAddingProfile && (
            <motion.div
              key="add"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md mx-auto space-y-6 text-left"
            >
              <h2 className="text-4xl font-bold tracking-tight text-center">Add Profile</h2>
              
              <form onSubmit={handleSaveAdd} className="glass p-6 md:p-8 rounded-2xl space-y-6">
                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <img
                    src={selectedAvatar}
                    alt="New Avatar"
                    className="w-20 h-20 rounded-lg object-cover border-2 border-netflix-primary"
                  />
                  <div className="flex-grow space-y-2 w-full">
                    <Input
                      label="Profile Name"
                      placeholder="Enter profile name"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Avatar Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-netflix-text-secondary tracking-wide uppercase">
                    Choose Avatar
                  </label>
                  <div className="flex gap-3 overflow-x-auto py-2">
                    {DEFAULT_AVATARS.map((avatar) => (
                      <button
                        key={avatar}
                        type="button"
                        onClick={() => setSelectedAvatar(avatar)}
                        className={`w-12 h-12 rounded-md overflow-hidden flex-shrink-0 border-2 cursor-pointer transition-all ${
                          selectedAvatar === avatar ? 'border-netflix-primary scale-110 shadow-glow' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={avatar} alt="Avatar option" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex space-x-2 pt-2">
                  <Button type="submit">Add Profile</Button>
                  <Button variant="outline" onClick={() => setIsAddingProfile(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* 3. WHO'S WATCHING LIST SCREEN */}
          {!editingProfile && !isAddingProfile && (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-10"
            >
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {isManageMode ? 'Manage Profiles' : "Who's watching?"}
              </h2>

              {/* Profiles Row */}
              <div className="flex flex-wrap justify-center gap-6 md:gap-10 pt-4">
                {user?.profiles.map((profile) => (
                  <div
                    key={profile.id}
                    onClick={() => handleSelect(profile.id)}
                    className="group flex flex-col items-center space-y-3 cursor-pointer w-28 md:w-36 select-none"
                  >
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden border-2 border-transparent transition-all duration-300 group-hover:border-white shadow-lg group-hover:scale-105 group-hover:shadow-glow/10">
                      <img
                        src={profile.avatar}
                        alt={profile.name}
                        className={`w-full h-full object-cover transition duration-300 ${
                          isManageMode ? 'brightness-50' : 'group-hover:contrast-110'
                        }`}
                      />
                      
                      {/* Manage pencil overlay */}
                      {isManageMode && (
                        <div className="absolute inset-0 flex justify-center items-center bg-black/40 text-2xl text-white">
                          <div className="p-2.5 rounded-full border border-white/50 bg-black/50 hover:bg-black transition-colors">
                            <IoPencilSharp />
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-netflix-text-secondary text-sm md:text-base font-medium group-hover:text-white transition-colors">
                      {profile.name}
                    </span>
                  </div>
                ))}

                {/* Add Profile Card */}
                {user?.profiles.length < 5 && (
                  <div
                    onClick={openAddProfileForm}
                    className="group flex flex-col items-center space-y-3 cursor-pointer w-28 md:w-36"
                  >
                    <div className="aspect-square w-full rounded-xl border-2 border-dashed border-netflix-border/50 flex justify-center items-center transition-all duration-300 hover:border-white hover:scale-105 hover:bg-white/5">
                      <IoAddOutline className="text-4xl text-netflix-text-secondary group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-netflix-text-secondary text-sm md:text-base font-medium group-hover:text-white transition-colors">
                      Add Profile
                    </span>
                  </div>
                )}
              </div>

              {/* Toggle Mode Button */}
              <div className="pt-8">
                <Button
                  variant="outline"
                  onClick={() => setIsManageMode(!isManageMode)}
                  className="px-6 py-2.5 text-xs uppercase font-bold tracking-widest border-netflix-text-secondary hover:border-white"
                >
                  {isManageMode ? 'Done' : 'Manage Profiles'}
                </Button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* 4. PIN PROMPT MODAL */}
      <AnimatePresence>
        {pinPromptProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex justify-center items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm text-center space-y-8 p-8"
            >
              <div className="space-y-4">
                <p className="text-netflix-text-secondary text-xs uppercase tracking-widest font-semibold">
                  Profile Lock is on
                </p>
                <img
                  src={pinPromptProfile.avatar}
                  alt={pinPromptProfile.name}
                  className="w-24 h-24 rounded-xl mx-auto border-2 border-netflix-primary shadow-glow object-cover"
                />
                <h3 className="text-2xl font-bold text-white">
                  Enter PIN to access {pinPromptProfile.name}
                </h3>
              </div>

              {/* Dots Indicators */}
              <div className={`flex justify-center space-x-4 py-2 ${pinError ? 'animate-bounce text-netflix-accent' : ''}`}>
                {Array.from({ length: 4 }).map((_, idx) => {
                  const filled = pinInput.length > idx
                  return (
                    <div
                      key={idx}
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                        filled
                          ? 'bg-white border-white scale-110 shadow-glow'
                          : 'border-white/30 bg-transparent'
                      }`}
                    />
                  )
                })}
              </div>

              {/* Pad digits grid */}
              <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto pt-4 select-none">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                  <button
                    key={num}
                    onClick={() => handlePinKeyPress(num)}
                    className="w-16 h-16 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 active:scale-95 text-xl font-bold text-white flex items-center justify-center mx-auto cursor-pointer transition-colors duration-200"
                  >
                    {num}
                  </button>
                ))}
                
                {/* Clear */}
                <button
                  onClick={() => setPinInput('')}
                  className="w-16 h-16 rounded-full text-xs font-bold text-netflix-text-secondary hover:text-white flex items-center justify-center mx-auto cursor-pointer"
                >
                  Clear
                </button>
                
                {/* 0 */}
                <button
                  onClick={() => handlePinKeyPress('0')}
                  className="w-16 h-16 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 active:scale-95 text-xl font-bold text-white flex items-center justify-center mx-auto cursor-pointer transition-colors duration-200"
                >
                  0
                </button>

                {/* Cancel/Exit */}
                <button
                  onClick={() => setPinPromptProfile(null)}
                  className="w-16 h-16 rounded-full text-xs font-bold text-netflix-accent hover:underline flex items-center justify-center mx-auto cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              
              <p className="text-netflix-text-secondary text-xs font-light">
                Hint: PIN is <strong className="text-white">1234</strong>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
