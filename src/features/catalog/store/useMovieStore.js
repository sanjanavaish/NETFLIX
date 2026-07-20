import { create } from 'zustand'
import { tmdbService } from '@/services/api'

export const useMovieStore = create((set) => ({
  featuredMovie: null,
  trending: [],
  topRated: [],
  originals: [],
  action: [],
  comedy: [],
  drama: [],
  horror: [],
  anime: [],
  popular: [],
  loading: false,
  error: null,
  
  selectedMovie: null,
  detailLoading: false,
  playingTrailer: null,

  fetchHomeData: async () => {
    set({ loading: true, error: null })
    try {
      const [
        trendingData,
        topRatedData,
        originalsData,
        actionData,
        comedyData,
        dramaData,
        horrorData,
        animeData,
        popularData,
      ] = await Promise.all([
        tmdbService.getTrending('all'),
        tmdbService.getTopRated('movie'),
        tmdbService.getOriginals(),
        tmdbService.getMoviesByGenre(28, 'movie'),
        tmdbService.getMoviesByGenre(35, 'movie'),
        tmdbService.getMoviesByGenre(18, 'movie'),
        tmdbService.getMoviesByGenre(27, 'movie'),
        tmdbService.getMoviesByGenre(16, 'movie'),
        tmdbService.getTrending('movie'),
      ])

      const featuredPool = originalsData.length > 0 ? originalsData : trendingData
      const randomFeatured = featuredPool.length > 0 
        ? featuredPool[Math.floor(Math.random() * featuredPool.length)] 
        : null

      set({
        trending: trendingData,
        topRated: topRatedData,
        originals: originalsData,
        action: actionData,
        comedy: comedyData,
        drama: dramaData,
        horror: horrorData,
        anime: animeData,
        popular: popularData,
        featuredMovie: randomFeatured,
        loading: false,
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch home data'
      set({ error: message, loading: false })
    }
  },

  fetchMovieDetail: async (id, mediaType = 'movie') => {
    set({ detailLoading: true, error: null })
    try {
      const [movie, credits, videos, reviews, similar] = await Promise.all([
        tmdbService.getDetails(id, mediaType),
        tmdbService.getCredits(id, mediaType),
        tmdbService.getVideos(id, mediaType),
        tmdbService.getReviews(id, mediaType),
        tmdbService.getSimilar(id, mediaType),
      ])

      set({
        selectedMovie: {
          movie,
          cast: credits.cast,
          videos,
          reviews,
          similar,
        },
        detailLoading: false,
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch movie details'
      set({ error: message, detailLoading: false })
    }
  },

  clearMovieDetail: () => {
    set({ selectedMovie: null })
  },

  setPlayingTrailer: (video) => {
    set({ playingTrailer: video })
  },
}))
