import Link from 'next/link';
import { Lock } from 'lucide-react';
import { notoSerif } from '../../fonts/fonts';

const page = () => {
  return (
    <main className='mx-auto flex min-h-[70vh] w-full max-w-lg items-center justify-center px-4 py-12'>
      <div className='flex w-full flex-col items-center gap-y-4 rounded-3xl border border-white/15 bg-white/[0.06] p-8 sm:p-10 text-center backdrop-filter backdrop-blur-md shadow-2xl shadow-black/40'>
        <div className='flex h-14 w-14 items-center justify-center rounded-full border border-red-500/40 bg-red-950/50 text-red-400'>
          <Lock size={26} aria-hidden="true" />
        </div>
        <h1 className={`${notoSerif.className} text-2xl sm:text-3xl font-medium text-white`}>
          Account Locked
        </h1>
        <p className={`${notoSerif.className} text-sm sm:text-base leading-relaxed text-white/70`}>
          Player accounts are currently under development and will open in an upcoming update.
        </p>
        <Link
          href="/"
          className={`${notoSerif.className} mt-2 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-6 py-2.5 text-sm text-white transition hover:bg-white/20`}
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}

export default page
