import Link from 'next/link'
import { notoSerif, roboto_condensed } from '../fonts/fonts'
import Image from 'next/image'

const CURRENT_YEAR = new Date().getFullYear()

const Footer = () => {
  const discordLink = 'https://discord.gg/eSrP6YzC5R'
  const email = 'hello@zenthos.dev'

  return (
    <footer className='relative mt-16 w-full border-t border-white/10 bg-black/40 px-4 sm:px-6 lg:px-8 pt-10 pb-6 backdrop-filter backdrop-blur-md'>
      <div className={`${roboto_condensed.className} mx-auto grid w-full max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4 text-center sm:text-left`}>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-white'>Games</h2>
          <Link
            className='text-base font-light text-white/75 transition-colors hover:text-white hover:underline'
            href='/darkvale'
          >
            DARKVALE
          </Link>
        </div>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-white'>Marketplaces</h2>
          <span className='text-base font-light text-white/60'>Steam</span>
          <span className='text-base font-light text-white/60'>Itch.io</span>
        </div>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-white'>Company</h2>
          <span className='text-base font-light text-white/60'>Zenthos Games</span>
        </div>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-white'>Contact Us</h2>
          <a
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-x-1.5 text-base font-light text-white/75 transition-colors hover:text-white hover:underline'
            href={discordLink}
          >
            <span>Discord</span>
            <Image
              src='/static/discord.svg'
              alt=''
              height={18}
              width={18}
            />
          </a>
          <a
            className='break-all text-base font-light text-white/75 transition-colors hover:text-white hover:underline'
            href={`mailto:${email}`}
          >
            {email}
          </a>
        </div>
      </div>
      <div className='mx-auto mt-8 max-w-5xl border-t border-white/10 pt-5 text-center'>
        <span className={`${notoSerif.className} text-sm text-white/55`}>
          © {CURRENT_YEAR} Zenthos Games. All rights reserved.
        </span>
      </div>
    </footer>
  )
}

export default Footer
