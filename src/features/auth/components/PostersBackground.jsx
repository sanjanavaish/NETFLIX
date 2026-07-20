import React from 'react'

export default function PostersBackground() {
  const postersList = [
    'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1505635338219-0a113f6ec6a6?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=300&q=80',
  ]

  return (
    <div className="posters absolute inset-0 overflow-hidden opacity-[0.12] pointer-events-none select-none z-0">
      {/* Skewed dense grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 w-[120%] h-[120%] -rotate-6 -translate-x-[10%] -translate-y-[10%]">
        {Array.from({ length: 32 }).map((_, i) => (
          <div 
            key={i} 
            className="aspect-[2/3] rounded-lg overflow-hidden border border-white/5 shadow-premium transition duration-500 hover:scale-105"
          >
            <img 
              src={postersList[i % postersList.length]} 
              alt="" 
              className="w-full h-full object-cover" 
              loading="lazy"
            />
          </div>
        ))}
      </div>
      {/* Overlay gradient to blend into black background */}
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-bg via-transparent to-netflix-bg z-10" />
    </div>
  )
}
