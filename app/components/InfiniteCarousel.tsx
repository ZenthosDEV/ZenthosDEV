'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface InfiniteCarouselProps {
  images: { id: number; src: string; alt?: string }[]
  autoPlay?: boolean
  intervalTime?: number
}

const InfiniteCarousel = ({ images, autoPlay = true, intervalTime = 5000 }: InfiniteCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const cycle = useCallback((direction: number) => setActiveIndex((current) => (current + direction + images.length) % images.length), [images.length])

  useEffect(() => {
    if (!autoPlay || images.length < 2) return
    const timer = window.setInterval(() => cycle(1), intervalTime)
    return () => window.clearInterval(timer)
  }, [autoPlay, cycle, intervalTime, images.length])

  if (!images.length) return null
  const active = images[activeIndex]

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/50 shadow-[0_24px_70px_rgba(0,0,0,.45)] sm:aspect-[2/1]">
        <Image key={active.id} src={active.src} alt={active.alt || 'Featured game artwork'} fill priority sizes="(max-width: 768px) 100vw, 900px" className="object-cover transition duration-700 group-hover:scale-[1.015]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
        <button type="button" aria-label="Previous image" onClick={() => cycle(-1)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/75 sm:left-5"><ChevronLeft size={20} /></button>
        <button type="button" aria-label="Next image" onClick={() => cycle(1)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/75 sm:right-5"><ChevronRight size={20} /></button>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2 backdrop-blur-md" aria-label={`Slide ${activeIndex + 1} of ${images.length}`}>
          {images.map((image, index) => <button key={image.id} type="button" aria-label={`Show image ${index + 1}`} aria-current={index === activeIndex} onClick={() => setActiveIndex(index)} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/80'}`} />)}
        </div>
      </div>
    </div>
  )
}

export default InfiniteCarousel
