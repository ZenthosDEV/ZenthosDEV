import NextImage from 'next/image'
import Link from 'next/link'
import { notoSerif } from '../fonts/fonts'

type NewsComponentProps = {
  date: string,
  title: string,
  content: string
}

const NewsComponent = ({ date, title, content }: NewsComponentProps) => {
  return (
    <article className='group flex w-full flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-xl shadow-black/30 backdrop-filter backdrop-blur-md transition-all duration-200 hover:border-red-500/35 hover:bg-white/[0.1]'>
      <div className='flex flex-1 flex-col items-start justify-between gap-y-2'>
        <span className={`${notoSerif.className} rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs text-red-300`}>
          {date}
        </span>
        <div className='flex flex-col items-start justify-center'>
          <h3 className={`${notoSerif.className} text-base sm:text-lg font-light text-white/75`}>
            {title}
          </h3>
          <span className={`${notoSerif.className} text-lg sm:text-xl font-medium text-white`}>
            {content}
          </span>
        </div>
        <Link
          href="/news"
          className={`${notoSerif.className} text-sm text-red-300 underline underline-offset-4 transition-colors hover:text-red-200`}
        >
          Read more
        </Link>
      </div>
      <NextImage
        className='w-full sm:w-[155px] h-auto shrink-0 rounded-xl border border-white/20 object-cover transition-transform duration-300 group-hover:scale-[1.03]'
        alt={`${content} thumbnail`}
        src={'/static/image_news_01.png'}
        height={80}
        width={145}
      />
    </article>
  )
}

export default NewsComponent
