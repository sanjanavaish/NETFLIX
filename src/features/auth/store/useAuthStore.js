import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEFAULT_AVATARS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80', // Blue
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', // Purple
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', // Green
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=150&q=80', // Yellow
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80', // Red
]

export const useAuthStore = create()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      activeProfile: null,
      isLoading: false,

      login: async (email) => {
        set({ isLoading: true })
        try {
          await new Promise((resolve) => setTimeout(resolve, 800))
          
          const existingUser = {
            email,
            profiles: [
              { id: '1', name: 'Primary Profile', avatar: DEFAULT_AVATARS[0], pin: '1234' },
              { id: '2', name: 'Kids', avatar: DEFAULT_AVATARS[1] },
              { id: '3', name: 'Guest', avatar: DEFAULT_AVATARS[2] },
            ],
            currentProfileId: null,
          }

          set({
            user: existingUser,
            isAuthenticated: true,
            activeProfile: null, // Force Profile Selection screen
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      signup: async (email) => {
        set({ isLoading: true })
        try {
          await new Promise((resolve) => setTimeout(resolve, 800))
          
          const newUser = {
            email,
            profiles: [
              { id: '1', name: 'Primary Profile', avatar: DEFAULT_AVATARS[0], pin: '1234' },
              { id: '2', name: 'Kids', avatar: DEFAULT_AVATARS[1] },
            ],
            currentProfileId: null,
          }

          set({
            user: newUser,
            isAuthenticated: true,
            activeProfile: null,
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          activeProfile: null,
        })
      },

      selectProfile: (profileId) => {
        const { user } = get()
        if (!user) return

        const profile = user.profiles.find((p) => p.id === profileId) || null
        set({
          activeProfile: profile,
          user: {
            ...user,
            currentProfileId: profileId,
          },
        })
      },

      addProfile: (name, avatar) => {
        const { user } = get()
        if (!user) return
        if (user.profiles.length >= 5) return

        const newProfile = {
          id: Date.now().toString(),
          name,
          avatar: avatar || DEFAULT_AVATARS[user.profiles.length % DEFAULT_AVATARS.length],
        }

        set({
          user: {
            ...user,
            profiles: [...user.profiles, newProfile],
          },
        })
      },

      deleteProfile: (profileId) => {
        const { user, activeProfile } = get()
        if (!user) return
        if (user.profiles.length <= 1) return

        const updatedProfiles = user.profiles.filter((p) => p.id !== profileId)
        const isActiveDeleted = activeProfile?.id === profileId
        
        set({
          activeProfile: isActiveDeleted ? null : activeProfile,
          user: {
            ...user,
            profiles: updatedProfiles,
            currentProfileId: isActiveDeleted ? null : user.currentProfileId,
          },
        })
      },

      updateProfile: (profileId, name, avatar) => {
        const { user, activeProfile } = get()
        if (!user) return

        const updatedProfiles = user.profiles.map((p) => {
          if (p.id === profileId) {
            return { ...p, name, avatar }
          }
          return p
        })

        const isCurrentActive = activeProfile?.id === profileId
        const updatedActiveProfile = isCurrentActive 
          ? { ...activeProfile, name, avatar } 
          : activeProfile

        set({
          activeProfile: updatedActiveProfile,
          user: {
            ...user,
            profiles: updatedProfiles,
          },
        })
      },
    }),
    {
      name: 'netflx-auth-storage',
    }
  )
)
export { DEFAULT_AVATARS }
