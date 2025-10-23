"use client"

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useEffect, useRef, useState } from 'react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface SwiperComponentProps {
  children: React.ReactNode
  className?: string
  autoplay?: boolean
  autoplayDelay?: number
  slidesPerView?: number | 'auto'
  spaceBetween?: number
  loop?: boolean
  navigation?: boolean
  pagination?: boolean
  breakpoints?: {
    [width: number]: {
      slidesPerView: number
      spaceBetween: number
    }
  }
}

export default function SwiperComponent({
  children,
  className = '',
  autoplay = true,
  autoplayDelay = 3000,
  slidesPerView = 1,
  spaceBetween = 30,
  loop = true,
  navigation = true,
  pagination = true,
  breakpoints = {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
}: SwiperComponentProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return <div className="animate-pulse bg-gray-200 h-96 rounded-lg"></div>
  }

  return (
    <div className={`swiper-container ${className}`} style={{ overflow: 'visible' }}>
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        loop={loop}
        autoplay={autoplay ? {
          delay: autoplayDelay,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        } : false}
        navigation={navigation}
        pagination={pagination ? {
          clickable: true,
          dynamicBullets: true,
        } : false}
        breakpoints={breakpoints}
        className={className}
        style={{ overflow: 'visible' }}
      >
        {children}
      </Swiper>
    </div>
  )
}
