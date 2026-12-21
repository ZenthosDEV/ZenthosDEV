import { notoSerif } from '../fonts/fonts'
import NextImage from 'next/image'

const BookUpdate = () => {
  return (
    <section className='mx-auto my-8 sm:my-12 flex w-full max-w-6xl flex-col items-center px-4 sm:px-6 lg:px-8'>
      <div className='surface flex flex-col items-center rounded-full px-6 sm:px-8 py-3'>
        <span className={`${notoSerif.className} text-xl sm:text-2xl font-medium text-ivory`}>
          Darkvale Story Book
        </span>
        <div className='mt-1.5 flex w-full max-w-xs items-center justify-center gap-2'>
          <hr className='flex-1 h-[1px] border-0 bg-gradient-to-r from-transparent to-gold/80' />
          <NextImage
            src="/static/circle-fill.svg"
            alt=""
            width={8}
            height={8}
          />
          <hr className='flex-1 h-[1px] border-0 bg-gradient-to-l from-transparent to-gold/80' />
        </div>
      </div>

      <div className='surface mt-6 grid w-full grid-cols-1 items-center gap-8 rounded-3xl p-6 sm:p-8 lg:p-10 lg:grid-cols-2 lg:gap-12'>
        <div className='flex flex-col items-center lg:items-start gap-y-4 text-center lg:text-left'>
          <h2 className={`${notoSerif.className} text-2xl text-center sm:text-3xl font-medium leading-snug text-ivory`}>
            Step into the Shadows of &quot;DARKVALE&quot;
          </h2>
          <p className={`${notoSerif.className} max-w-prose text-sm sm:text-base text-justify md:text-lg leading-relaxed text-ivory/75`}>
            {`Step into Blackwood, where every whisper hides a secret and every shadow tells a story.
            DARKVALE the official storybook of the upcoming thriller-horror video game takes you
            deep into a world of mystery, fear, and the unknown. Follow a detective’s desperate search for a
            missing police officer as he unravels a web of mysterious deaths, haunted secrets, and restless
            spirits that refuse to stay buried. Be the first to experience the full story behind
            one of the most anticipated horror games of the year.`}
          </p>
          <p className={`${notoSerif.className} rounded-xl border border-gold/30 bg-linear-to-r from-red-950/70 to-red-950/20 px-4 py-2.5 text-center text-sm sm:text-base uppercase tracking-wide text-red-100`}>
            Limited copies available! Grab yours before the darkness consumes it all.
          </p>
        </div>
        <div className='flex w-full justify-center'>
          <NextImage
            src="/static/book_mockup.png"
            alt="Darkvale storybook mockup"
            width={462}
            height={400}
            className='w-full max-w-[440px] h-auto rounded-2xl drop-shadow-[0_30px_40px_rgba(143,22,32,0.45)]'
          />
        </div>
      </div>
    </section>
  )
}

export default BookUpdate
