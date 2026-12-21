import { notoSerif, rancho } from '../fonts/fonts'
import NextImage from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import InfiniteCarousel from './InfiniteCarousel'

const Images = [
  { id: 1, src: '/static/image_03.png', alt: 'Darkvale environment artwork' },
  { id: 2, src: '/static/image_04.jpg', alt: 'Darkvale world artwork' },
  { id: 3, src: '/static/image_01.png', alt: 'Darkvale game scene' },
  { id: 4, src: '/static/image_02.jpg', alt: 'Darkvale atmosphere' },
]

const Hero = () => (
  <section className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 pb-16 pt-5 text-center sm:px-8 sm:pt-10">
    <div className="flex w-full flex-col items-center">
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.42em] text-red-300/90 sm:text-xs">Independent game development studio</p>
      <h1 className="font-[Revamped] text-[clamp(3.5rem,12vw,7.5rem)] leading-[.95] text-white drop-shadow-[0_8px_30px_rgba(0,0,0,.55)]">Zenthos</h1>
      <div className="mt-5 flex w-full max-w-xl items-center justify-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/45" />
        <NextImage src="/static/circle-fill.svg" alt="" width={10} height={10} />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/45" />
      </div>
      <p className={`mt-4 text-[clamp(1.8rem,5vw,3.1rem)] leading-tight tracking-tight text-white/90 ${rancho.className}`}>Where Imagination Meets Reality</p>
    </div>

    <div className="mt-9 w-full">
      <div className="mb-4 flex items-center justify-between gap-4 text-left">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.3em] text-red-300">Featured universe</p><h2 className={`${notoSerif.className} mt-1 text-xl text-white sm:text-2xl`}>A glimpse into DARKVALE</h2></div>
        <span className="hidden text-xs tracking-widest text-white/35 sm:block">01 — 04</span>
      </div>
      <InfiniteCarousel images={Images} intervalTime={5000} autoPlay />
    </div>

    <div className="mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/[.045] px-5 py-5 shadow-xl backdrop-blur-md sm:px-8">
      <p className={`${notoSerif.className} text-sm leading-7 text-white/70 sm:text-base`}>
        At Zenthos, we believe in the power of imagination. Our games blur the line between dreams and reality, bringing curious worlds, memorable stories and meaningful adventures to life.
      </p>
    </div>
    <Link href="/darkvale" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full border border-red-300/30 bg-red-950/70 px-7 text-sm font-semibold tracking-wide text-white shadow-[0_8px_30px_rgba(127,29,29,.2)] transition hover:-translate-y-0.5 hover:border-red-200/60 hover:bg-red-900/80">
      Explore DARKVALE <ArrowRight size={17} />
    </Link>
  </section>
)

export default Hero
