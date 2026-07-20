import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useListStore = create()(
  persist(
    (set, get) => ({
      watchlists: {},
      history: {},

      addToWatchlist: (profileId, movie) => {
        const { watchlists } = get()
        const profileList = watchlists[profileId] || []
        
        if (profileList.some((m) => m.id === movie.id)) return

        set({
          watchlists: {
            ...watchlists,
            [profileId]: [movie, ...profileList],
          },
        })
      },

      removeFromWatchlist: (profileId, movieId) => {
        const { watchlists } = get()
        const profileList = watchlists[profileId] || []

        set({
          watchlists: {
            ...watchlists,
            [profileId]: profileList.filter((m) => m.id !== movieId),
          },
        })
      },

      isInWatchlist: (profileId, movieId) => {
        const { watchlists } = get()
        const profileList = watchlists[profileId] || []
        return profileList.some((m) => m.id === movieId)
      },

      getWatchlist: (profileId) => {
        return get().watchlists[profileId] || []
      },

      addToHistory: (profileId, movie) => {
        const { history } = get()
        const profileHistory = history[profileId] || []
        const filteredHistory = profileHistory.filter((m) => m.id !== movie.id)

        set({
          history: {
            ...history,
            [profileId]: [movie, ...filteredHistory].slice(0, 20),
          },
        })
      },

      removeFromHistory: (profileId, movieId) => {
        const { history } = get()
        const profileHistory = history[profileId] || []

        set({
          history: {
            ...history,
            [profileId]: profileHistory.filter((m) => m.id !== movieId),
          },
        })
      },

      getHistory: (profileId) => {
        return get().history[profileId] || []
      },

      clearHistory: (profileId) => {
        const { history } = get()
        set({
          history: {
            ...history,
            [profileId]: [],
          },
        })
      },
    }),
    {
      name: 'netflx-list-storage',
    }
  )
)
