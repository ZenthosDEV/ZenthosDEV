import Link from 'next/link'
import { notoSerif, rancho } from '../fonts/fonts'
import NextImage from 'next/image'
import { ArrowRight } from 'lucide-react'
import InfiniteCarousel from './InfiniteCarousel'

const Images = [
  { id: 1, src: "/static/image_03.png", alt: "DARKVALE environment preview 1" },
  { id: 2, src: "/static/image_04.jpg", alt: "DARKVALE environment preview 2" },
  { id: 3, src: "/static/image_01.png", alt: "DARKVALE environment preview 3" },
  { id: 4, src: "/static/image_02.jpg", alt: "DARKVALE environment preview 4" }
];

const Hero = () => {
  return (
    <section className='flex flex-col items-center justify-center gap-y-8 sm:gap-y-10 md:gap-y-12 px-4 sm:px-6 text-center mb-10 md:mb-16'>
      <div className='flex w-full max-w-3xl flex-col items-center justify-center'>
        <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-wide text-white font-[Revamped] text-shadow-lg'>
          Zenthos
        </h1>
        <div className='mt-2 flex w-full max-w-md justify-center items-center gap-2'>
          <hr className='flex-1 h-[2px] border-0 bg-gradient-to-r from-transparent to-white/60' />
          <NextImage
            src="/static/circle-fill.svg"
            alt=""
            width={12}
            height={12}
          />
          <hr className='flex-1 h-[2px] border-0 bg-gradient-to-l from-transparent to-white/60' />
        </div>
        <p className={`mt-3 sm:mt-4 text-shadow-lg text-3xl sm:text-4xl md:text-5xl text-white/85 tracking-tight ${rancho.className}`}>
          Where Imagination Meets Reality
        </p>
      </div>

      <div className="flex w-full flex-col items-center pt-2 sm:pt-4">
        <InfiniteCarousel
          images={Images}
          /* 5 second wait before cycling */
          intervalTime={5000}
          autoPlay={true}
        />
      </div>

      <div className='w-full max-w-2xl'>
        <p className={`${notoSerif.className} rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 sm:px-7 sm:py-5 text-sm sm:text-base md:text-lg leading-relaxed text-white/90 backdrop-filter backdrop-blur-md shadow-xl shadow-black/30`}>
          &quot; At Zenthos, we believe in the power of imagination. Our games are crafted to blur the line between DREAMS and REALITY,
          sparking wonder and adventure with every interaction. Fueled by creativity and driven by innovation &quot;
        </p>
      </div>

      <div>
        <Link
          href="/darkvale"
          className='group inline-flex items-center gap-2.5 rounded-full border border-red-500/40 bg-red-900/40 px-7 py-3.5 text-sm sm:text-base font-medium text-white backdrop-filter backdrop-blur-md shadow-lg shadow-red-950/50 transition-all duration-200 hover:border-red-400/70 hover:bg-red-800/60 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400'
        >
          <span>Explore Games</span>
          <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default Hero
