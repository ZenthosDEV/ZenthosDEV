import { notoSerif } from '../fonts/fonts'
import NextImage from 'next/image'

const BookUpdate = () => {
  return (
    <section className='mx-auto my-8 sm:my-12 flex w-full max-w-6xl flex-col items-center px-4 sm:px-6 lg:px-8'>
      <div className='flex flex-col items-center rounded-full border border-white/15 bg-white/[0.06] px-6 sm:px-8 py-3 backdrop-filter backdrop-blur-md shadow-lg shadow-black/30'>
        <span className={`${notoSerif.className} text-xl sm:text-2xl font-medium text-white`}>
          Darkvale Story Book
        </span>
        <div className='mt-1.5 flex w-full max-w-xs items-center justify-center gap-2'>
          <hr className='flex-1 h-[1px] border-0 bg-gradient-to-r from-transparent to-white/60' />
          <NextImage
            src="/static/circle-fill.svg"
            alt=""
            width={8}
            height={8}
          />
          <hr className='flex-1 h-[1px] border-0 bg-gradient-to-l from-transparent to-white/60' />
        </div>
      </div>

      <div className='mt-6 grid w-full grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8 lg:p-10 backdrop-filter backdrop-blur-md shadow-2xl shadow-black/40 lg:grid-cols-2 lg:gap-12'>
        <div className='flex flex-col items-center lg:items-start gap-y-4 text-center lg:text-left'>
          <h2 className={`${notoSerif.className} text-2xl sm:text-3xl font-medium leading-snug text-white`}>
            Step into the Shadows of &quot;DARKVALE&quot;
          </h2>
          <p className={`${notoSerif.className} max-w-prose text-sm sm:text-base md:text-lg leading-relaxed text-white/80`}>
            {`Step into Blackwood, where every whisper hides a secret and every shadow tells a story.
            DARKVALE the official storybook of the upcoming thriller-horror video game takes you
            deep into a world of mystery, fear, and the unknown. Follow a detective’s desperate search for a
            missing police officer as he unravels a web of mysterious deaths, haunted secrets, and restless
            spirits that refuse to stay buried. Be the first to experience the full story behind
            one of the most anticipated horror games of the year.`}
          </p>
          <p className={`${notoSerif.className} rounded-xl border border-red-500/30 bg-red-950/35 px-4 py-2.5 text-sm sm:text-base uppercase tracking-wide text-red-200`}>
            Limited copies available! Grab yours before the darkness consumes it all.
          </p>
        </div>
        <div className='flex w-full justify-center'>
          <NextImage
            src="/static/book_mockup.png"
            alt="Darkvale storybook mockup"
            width={462}
            height={400}
            className='w-full max-w-[440px] h-auto rounded-2xl drop-shadow-2xl'
          />
        </div>
      </div>
    </section>
  )
}

export default BookUpdate
