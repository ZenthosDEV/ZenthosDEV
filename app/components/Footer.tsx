import Link from 'next/link'
import { notoSerif, roboto_condensed } from '../fonts/fonts'
import Image from 'next/image'

const CURRENT_YEAR = new Date().getFullYear()

const Footer = () => {
  const discordLink = 'https://discord.gg/eSrP6YzC5R'
  const email = 'hello@zenthos.dev'

  return (
    <footer className='relative mt-16 w-full bg-[linear-gradient(90deg,transparent,rgba(201,168,106,0.6),transparent),linear-gradient(180deg,rgba(20,8,11,0.6),rgba(0,0,0,0.85))] bg-size-[100%_1px,100%_100%] bg-no-repeat px-4 sm:px-6 lg:px-8 pt-10 pb-6 backdrop-blur-md'>
      <div className={`${roboto_condensed.className} mx-auto grid w-full max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4 text-center sm:text-left`}>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-gold'>Games</h2>
          <Link
            className='text-base font-light text-ivory/75 transition-colors hover:text-ivory hover:underline'
            href='/darkvale'
          >
            DARKVALE
          </Link>
        </div>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-gold'>Marketplaces</h2>
          <span className='text-base font-light text-ivory/60'>Steam</span>
          <Link
            className='text-base font-light text-ivory/75 transition-colors hover:text-ivory hover:underline'
            href='https://zenthos-nevu-core.itch.io/' target='_blank'
          >
            itch.io
          </Link>
        </div>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-gold'>Company</h2>
          <span className='text-base font-light text-ivory/60'>Zenthos Games</span>
        </div>
        <div className='flex flex-col items-center sm:items-start gap-y-2'>
          <h2 className='text-xl font-medium tracking-wide text-gold'>Contact Us</h2>
          <a
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-x-1.5 text-base font-light text-ivory/75 transition-colors hover:text-ivory hover:underline'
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
            className='break-all text-base font-light text-ivory/75 transition-colors hover:text-ivory hover:underline'
            href={`mailto:${email}`}
          >
            {email}
          </a>
        </div>
      </div>
      <div className='mx-auto mt-8 max-w-5xl border-t border-gold/15 pt-5 text-center'>
        <span className={`${notoSerif.className} text-sm text-ivory/55`}>
          © {CURRENT_YEAR} Zenthos Games. All rights reserved.
        </span>
      </div>
    </footer>
  )
}

export default Footer
