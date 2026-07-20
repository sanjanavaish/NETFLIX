import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import Loader from '@/components/Loader'
import MainLayout from '@/layout/MainLayout'

// Lazy Load Pages
const Landing = lazy(() => import('@/features/auth/pages/Landing'))
const Login = lazy(() => import('@/features/auth/pages/Login'))
const Signup = lazy(() => import('@/features/auth/pages/Signup'))
const Home = lazy(() => import('@/features/catalog/pages/Home'))
const MovieDetails = lazy(() => import('@/features/catalog/pages/MovieDetails'))
const Search = lazy(() => import('@/features/catalog/pages/Search'))
const Genres = lazy(() => import('@/features/catalog/pages/Genres'))
const MyList = lazy(() => import('@/features/account/pages/MyList'))
const Profile = lazy(() => import('@/features/account/pages/Profile'))
const Profiles = lazy(() => import('@/features/auth/pages/Profiles'))
const Watch = lazy(() => import('@/features/player/pages/Watch'))
const Settings = lazy(() => import('@/features/account/pages/Settings'))
const NotFound = lazy(() => import('@/pages/NotFound'))

// 1. Protected Route Guard
// Ensures user is logged in, and has selected a profile
function ProtectedRoute({ children }) {
  const { isAuthenticated, activeProfile } = useAuthStore()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location }} />
  }

  // If logged in, but no active profile, force profile selection
  if (!activeProfile && location.pathname !== '/profiles') {
    return <Navigate to="/profiles" replace />
  }

  return children
}

// 2. Public Route Guard (Redirects away from landing/auth pages if already logged in)
function PublicRoute({ children }) {
  const { isAuthenticated, activeProfile } = useAuthStore()

  if (isAuthenticated) {
    if (!activeProfile) {
      return <Navigate to="/profiles" replace />
    }
    return <Navigate to="/home" replace />
  }

  return children
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <Landing />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

        {/* PROTECTED ROUTES (NO MAIN LAYOUT) */}
        <Route
          path="/profiles"
          element={
            <ProtectedRoute>
              <Profiles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/watch/:id"
          element={
            <ProtectedRoute>
              <Watch />
            </ProtectedRoute>
          }
        />

        {/* PROTECTED ROUTES (WITH NAV & FOOTER MAIN LAYOUT) */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Home />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/movie/:id"
          element={
            <ProtectedRoute>
              <MainLayout>
                <MovieDetails />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Search />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/genres"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Genres />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/mylist"
          element={
            <ProtectedRoute>
              <MainLayout>
                <MyList />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Settings />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* 404 CATCH-ALL */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
