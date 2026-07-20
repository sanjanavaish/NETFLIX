import React from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-netflix-bg text-white flex flex-col justify-between select-none">
      <Navbar />
      <main className="flex-grow w-full relative">
        {children}
      </main>
      <Footer />
    </div>
  )
}
