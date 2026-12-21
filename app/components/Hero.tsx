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
        <h1 className='title-metal px-2 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-wide font-[Revamped]'>
          Zenthos
        </h1>
        <div className='mt-2 flex w-full max-w-md justify-center items-center gap-2'>
          <hr className='flex-1 h-px border-0 bg-gradient-to-r from-transparent to-gold/80' />
          <NextImage
            src="/static/circle-fill.svg"
            alt=""
            width={12}
            height={12}
          />
          <hr className='flex-1 h-px border-0 bg-gradient-to-l from-transparent to-gold/80' />
        </div>
        <p className={`mt-3 sm:mt-4 text-shadow-lg text-3xl sm:text-4xl md:text-5xl text-ivory/85 ${rancho.className}`}>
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
        <p className={`${notoSerif.className} surface rounded-2xl px-5 py-4 sm:px-7 sm:py-5 text-sm sm:text-base md:text-lg leading-relaxed text-ivory/90`}>
          &quot; At Zenthos, we believe in the power of imagination. Our games are crafted to blur the line between DREAMS and REALITY,
          sparking wonder and adventure with every interaction. Fueled by creativity and driven by innovation &quot;
        </p>
      </div>

      <div>
        <Link
          href="/darkvale"
          className='btn-premium group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-medium text-white transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold'
        >
          <span>Explore Games</span>
          <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default Hero
