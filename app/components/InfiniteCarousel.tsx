'use client';

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface InfiniteCarouselProps {
  images: { id: number, src: string; alt?: string }[];
  autoPlay?: boolean;
  intervalTime?: number;
}

const InfiniteCarousel = ({
  images,
  autoPlay = true,
  intervalTime = 3000
}: InfiniteCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const cycleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const cyclePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!autoPlay || isPaused) return;
    const timer = setInterval(cycleNext, intervalTime);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, cycleNext, intervalTime]);

  if (!images || images.length === 0) return null;

  return (
    <section
      className="group w-full max-w-5xl mx-auto select-none"
      aria-roledescription="carousel"
      aria-label="Featured game screenshots"
    >
      <div
        className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Previous slide"
          className="shrink-0 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white/70 opacity-45 backdrop-blur-sm transition-[opacity,background-color,border-color,color,transform] duration-200 group-hover:opacity-75 hover:opacity-100! hover:bg-black/75 hover:border-red-500/50 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500/60 cursor-pointer"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <div className="relative flex-1 min-w-0 max-w-225 h-49 sm:h-56 md:h-67 overflow-hidden">
          {images.map((img, index) => {
            const num = images.length;
            let diff = (index - activeIndex + num) % num;
            if (diff > Math.floor(num / 2)) {
              diff -= num;
            }

            let stateClasses = "";
            let zIndex = 0;

            if (diff === 0) {
              stateClasses = "translate-x-0 scale-100 opacity-100 border-gold/50";
              zIndex = 20;
            } else if (diff === -1) {
              stateClasses = "-translate-x-[35%] sm:-translate-x-[58%] md:-translate-x-[62%] scale-[0.8] sm:scale-[0.66] opacity-0 sm:opacity-55 hover:sm:opacity-85 border-white/10 cursor-pointer";
              zIndex = 10;
            } else if (diff === 1) {
              stateClasses = "translate-x-[35%] sm:translate-x-[58%] md:translate-x-[62%] scale-[0.8] sm:scale-[0.66] opacity-0 sm:opacity-55 hover:sm:opacity-85 border-white/10 cursor-pointer";
              zIndex = 10;
            } else {
              stateClasses = "translate-x-0 scale-50 opacity-0 border-transparent pointer-events-none";
              zIndex = 0;
            }

            return (
              <div
                key={img.id ?? index}
                aria-hidden={diff !== 0}
                className={`absolute left-0 right-0 mx-auto top-1/2 -translate-y-1/2 w-full max-w-82.5 sm:max-w-92.5 md:max-w-110 aspect-video overflow-hidden rounded-xl border will-change-[translate,scale,opacity] transition-[translate,scale,opacity,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${stateClasses}`}
                style={{ zIndex }}
              >
                <Image
                  src={img.src}
                  alt={img.alt || "Carousel image"}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 330px, (max-width: 768px) 370px, 440px"
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 bg-black/40 transition-opacity duration-500 pointer-events-none ${
                    diff === 0 ? "opacity-0" : "opacity-100"
                  }`}
                  aria-hidden="true"
                />
                {(diff === -1 || diff === 1) && (
                  <button
                    type="button"
                    onClick={diff === -1 ? cyclePrev : cycleNext}
                    tabIndex={-1}
                    aria-label={diff === -1 ? "Previous slide" : "Next slide"}
                    className="absolute inset-0 z-10 cursor-pointer bg-transparent"
                  />
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={cycleNext}
          aria-label="Next slide"
          className="shrink-0 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white/70 opacity-45 backdrop-blur-sm transition-[opacity,background-color,border-color,color,transform] duration-200 group-hover:opacity-75 hover:opacity-100! hover:bg-black/75 hover:border-red-500/50 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500/60 cursor-pointer"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Slide selector">
        {images.map((img, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={img.id ?? index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive ? "w-6 bg-red-500" : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};

export default InfiniteCarousel;
