import axios from 'axios'
import { MOCK_MOVIES, MOCK_GENRES, MOCK_CAST, MOCK_REVIEWS, MOCK_VIDEOS } from './mockData'

const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const axiosClient = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: API_KEY,
  },
})

// Helper to check if TMDB is configured
const isLiveMode = () => {
  return !!API_KEY && API_KEY !== 'YOUR_TMDB_API_KEY'
}

// Helper to simulate network latency for Mock Mode
const delay = (data, ms = 400) => {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export const tmdbService = {
  // Get TMDB Image URL (handles poster & backdrop paths)
  getImageUrl: (path, size = 'w500') => {
    if (!path) return 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=500&q=80'
    if (path.startsWith('http')) return path
    return `https://image.tmdb.org/t/p/${size}${path}`
  },

  // 1. Get Trending Movies/TV Shows
  getTrending: async (mediaType = 'all') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/trending/${mediaType}/week`)
      return response.data.results
    } else {
      const filtered = MOCK_MOVIES.filter((m) => {
        if (mediaType === 'all') return true
        return m.media_type === mediaType
      })
      return delay(filtered)
    }
  },

  // 2. Get Top Rated
  getTopRated: async (mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/${mediaType}/top_rated`)
      return response.data.results
    } else {
      const sorted = [...MOCK_MOVIES]
        .filter((m) => m.media_type === mediaType || !m.media_type)
        .sort((a, b) => b.vote_average - a.vote_average)
      return delay(sorted)
    }
  },

  // 3. Get Netflix Originals
  getOriginals: async () => {
    if (isLiveMode()) {
      const response = await axiosClient.get('/discover/tv', {
        params: { with_networks: 213 },
      })
      return response.data.results
    } else {
      const tvOriginals = MOCK_MOVIES.filter((m) => m.media_type === 'tv')
      return delay(tvOriginals)
    }
  },

  // 4. Get Movies/TV by Genre ID
  getMoviesByGenre: async (genreId, mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/discover/${mediaType}`, {
        params: { with_genres: genreId },
      })
      return response.data.results
    } else {
      const filtered = MOCK_MOVIES.filter(
        (m) => m.genre_ids.includes(genreId) && (m.media_type === mediaType || !m.media_type)
      )
      return delay(filtered)
    }
  },

  // 5. Get Movie Details
  getDetails: async (id, mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/${mediaType}/${id}`)
      return response.data
    } else {
      const movie = MOCK_MOVIES.find((m) => m.id === id)
      if (!movie) throw new Error('Movie not found')
      const populatedGenres = MOCK_GENRES.filter((g) => movie.genre_ids.includes(g.id))
      return delay({ ...movie, genres: populatedGenres })
    }
  },

  // 6. Get Cast and Crew Credits
  getCredits: async (id, mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/${mediaType}/${id}/credits`)
      return response.data
    } else {
      const cast = MOCK_CAST[id] || [
        { id: 991, name: 'Main Actor', character: 'Hero', profile_path: null, order: 1 },
        { id: 992, name: 'Supporting Actress', character: 'Sidekick', profile_path: null, order: 2 },
      ]
      const crew = [
        { id: 993, name: 'Director Name', job: 'Director', department: 'Directing', profile_path: null },
      ]
      return delay({ cast, crew })
    }
  },

  // 7. Get Trailer Videos
  getVideos: async (id, mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/${mediaType}/${id}/videos`)
      return response.data.results
    } else {
      const videos = MOCK_VIDEOS[id] || [
        {
          id: 'mock-trailer',
          iso_639_1: 'en',
          iso_3166_1: 'US',
          name: 'Official Mock Trailer',
          key: 'dQw4w9WgXcQ',
          site: 'YouTube',
          size: 1080,
          type: 'Trailer',
          official: true,
          published_at: new Date().toISOString(),
        },
      ]
      return delay(videos)
    }
  },

  // 8. Get Reviews
  getReviews: async (id, mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/${mediaType}/${id}/reviews`)
      return response.data.results
    } else {
      const reviews = MOCK_REVIEWS[id] || [
        {
          id: 'mock-r-default',
          author: 'Netflx Critic',
          author_details: { name: 'Critic', username: 'critic', avatar_path: null, rating: 8 },
          content: 'A thrilling watch from start to finish! High production value, solid acting, and an immersive score. Definitely recommended for fans of the genre.',
          created_at: new Date().toISOString(),
          url: '',
        },
      ]
      return delay(reviews)
    }
  },

  // 9. Get Recommendations / Similar Movies
  getSimilar: async (id, mediaType = 'movie') => {
    if (isLiveMode()) {
      const response = await axiosClient.get(`/${mediaType}/${id}/similar`)
      return response.data.results
    } else {
      const movie = MOCK_MOVIES.find((m) => m.id === id)
      const currentGenreIds = movie?.genre_ids || []
      const similar = MOCK_MOVIES.filter(
        (m) => m.id !== id && m.genre_ids.some((gid) => currentGenreIds.includes(gid))
      )
      return delay(similar.length > 0 ? similar : MOCK_MOVIES.filter((m) => m.id !== id))
    }
  },

  // 10. Search Movies/TV Shows
  search: async (query) => {
    if (!query.trim()) return []
    if (isLiveMode()) {
      const response = await axiosClient.get('/search/multi', {
        params: { query },
      })
      return response.data.results.filter(
        (item) => item.media_type === 'movie' || item.media_type === 'tv'
      )
    } else {
      const filtered = MOCK_MOVIES.filter(
        (m) =>
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          (m.name && m.name.toLowerCase().includes(query.toLowerCase())) ||
          m.overview.toLowerCase().includes(query.toLowerCase())
      )
      return delay(filtered)
    }
  },

  // 11. Get Genres mapping list
  getGenres: async () => {
    if (isLiveMode()) {
      const response = await axiosClient.get('/genre/movie/list')
      return response.data.genres
    } else {
      return delay(MOCK_GENRES)
    }
  },
}
