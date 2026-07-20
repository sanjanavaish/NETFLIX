import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import MovieCard from './MovieCard'

// Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function MovieRow({ title, movies = [], onInfoClick }) {
  if (movies.length === 0) return null

  return (
    <div className="space-y-2 py-4 px-4 md:px-8 select-none">
      {/* Category Title */}
      <h2 className="text-lg md:text-2xl font-bold tracking-tight text-white/90 hover:text-white transition-colors pl-1">
        {title}
      </h2>

      {/* Carousel */}
      <div className="relative group/row">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={true}
          pagination={{ clickable: true, dynamicBullets: true }}
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            480: { slidesPerView: 2.5, spaceBetween: 12 },
            640: { slidesPerView: 3, spaceBetween: 16 },
            768: { slidesPerView: 4, spaceBetween: 16 },
            1024: { slidesPerView: 5, spaceBetween: 18 },
            1440: { slidesPerView: 6, spaceBetween: 20 },
            1920: { slidesPerView: 7, spaceBetween: 24 },
          }}
          className="py-4 !overflow-visible"
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id} className="!h-auto">
              <MovieCard movie={movie} onInfoClick={onInfoClick} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}
