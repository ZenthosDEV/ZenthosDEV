import Image from 'next/image'
import { notoSerif } from '../fonts/fonts'
import Link from 'next/link'

const Subscribe = () => {

  return (
    <section className='mx-auto my-8 sm:my-12 flex w-full max-w-xl items-center justify-center px-4'>
      <div className='flex w-full flex-col items-center justify-center gap-y-3 rounded-tr-4xl rounded-bl-4xl border border-white/15 bg-white/[0.06] px-6 sm:px-12 py-8 backdrop-filter backdrop-blur-md shadow-2xl shadow-black/40'>
        <Image
          src='/static/eye-red-black.png'
          alt='Zenthos Games emblem'
          width={120}
          height={47}
          className='h-auto w-[110px] sm:w-[120px]'
        />
        <div className='flex flex-col items-center text-center'>
          <p className={`${notoSerif.className} text-sm sm:text-base uppercase tracking-widest text-red-300/90`}>
            Subscribe &amp; Follow
          </p>
          <h2 className={`${notoSerif.className} mt-1 text-2xl sm:text-3xl font-light text-white`}>
            Zenthos Games
          </h2>
          <div className='mt-4 flex flex-row items-center gap-x-6'>
            <Link target='_blank' rel='noopener noreferrer' aria-label='Facebook' href={"#"} className='transition-transform hover:scale-110'>
              <Image
                src='/static/LogosFacebook.png'
                alt='facebook'
                width={30}
                height={30}
              />
            </Link>
            <Link href={"#"} aria-label='TikTok' className='transition-transform hover:scale-110'>
              <Image
                src='/static/LogosTiktokIcon.png'
                alt='tiktok'
                width={26}
                height={26}
              />
            </Link>
            <Link target='_blank' rel='noopener noreferrer' aria-label='YouTube' href={"https://www.youtube.com/@ZenthosDEV"} className='transition-transform hover:scale-110'>
              <Image
                src='/static/LogosYoutubeIcon.png'
                alt='youtube'
                width={32}
                height={32}
              />
            </Link>
            <Link target='_blank' rel='noopener noreferrer' aria-label='Discord' href={"https://discord.gg/eSrP6YzC5R"} className='transition-transform hover:scale-110'>
              <Image
                src='/static/LogosDiscordIcon.png'
                alt='discord'
                width={32}
                height={32}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Subscribe
