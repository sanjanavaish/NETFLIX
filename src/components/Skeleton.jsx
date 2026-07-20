import React from 'react'

// Generic base skeleton wrapper
export default function Skeleton({ className = '' }) {
  return (
    <div className={`bg-netflix-card animate-pulse rounded-lg ${className}`} />
  )
}

// 1. Loading template for Hero Banner
export function HeroSkeleton() {
  return (
    <div className="w-full h-[56.25vw] max-h-[800px] min-h-[400px] bg-netflix-bg relative flex items-end p-8 md:p-16">
      {/* Background shape */}
      <div className="absolute inset-0 bg-netflix-card animate-pulse" />
      
      {/* Cinematic gradient mock */}
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-bg via-transparent to-transparent z-10" />

      <div className="max-w-2xl w-full z-20 space-y-6">
        <Skeleton className="w-[60%] h-12 md:h-16" />
        <Skeleton className="w-[40%] h-6" />
        <div className="space-y-2">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-[90%] h-4" />
          <Skeleton className="w-[70%] h-4" />
        </div>
        <div className="flex space-x-4">
          <Skeleton className="w-32 h-12 rounded-lg" />
          <Skeleton className="w-36 h-12 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

// 2. Loading template for Movie Row
export function RowSkeleton({ count = 6 }) {
  return (
    <div className="space-y-4 py-4 px-4 md:px-8 select-none">
      <Skeleton className="w-48 h-6" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 overflow-hidden">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="aspect-[2/3] w-full relative">
            <Skeleton className="absolute inset-0 w-full h-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

// 3. Loading template for Details view
export function DetailSkeleton() {
  return (
    <div className="w-full min-h-screen bg-netflix-bg relative py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Left Side poster */}
        <div className="aspect-[2/3] w-full">
          <Skeleton className="w-full h-full rounded-2xl" />
        </div>
        
        {/* Right Side details */}
        <div className="md:col-span-2 space-y-6">
          <Skeleton className="w-[80%] h-12" />
          <Skeleton className="w-[40%] h-6" />
          <div className="flex space-x-2">
            <Skeleton className="w-16 h-6" />
            <Skeleton className="w-24 h-6" />
            <Skeleton className="w-16 h-6" />
          </div>
          <div className="space-y-3">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-[80%] h-4" />
          </div>
          <div className="flex space-x-4 pt-4">
            <Skeleton className="w-32 h-12" />
            <Skeleton className="w-12 h-12 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
