import { YouTubeEmbed } from '@next/third-parties/google'
import NewsComponent from './NewsComponent'
import { notoSerif } from '../fonts/fonts'

const News = () => {
  const data: {
    date: string,
    title: string,
    content: string
  }[] = [
      {
        date: '10th Oct 2024',
        title: 'Dev Update',
        content: 'Darkvale Game Development'
      },
      {
        date: '10th Sep 2025',
        title: 'Dev Update',
        content: 'Unity Animation Rigging'
      },
      {
        date: '27th Dec 2025',
        title: 'Game Update',
        content: '3D Model Creation in Blender'
      }
    ]

  return (
    <section className='mx-auto my-8 sm:my-12 w-full max-w-6xl px-4 sm:px-6 lg:px-8'>
      <div className='grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12'>
        <div className='flex flex-col items-center gap-y-4'>
          <h2 className={`${notoSerif.className} text-2xl sm:text-3xl font-medium uppercase tracking-wide text-white`}>
            Latest News!
          </h2>
          <div className='w-full overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-2xl shadow-black/50'>
            <YouTubeEmbed videoid="87jY6ViRebI" params="controls=0" />
          </div>
          <p className={`${notoSerif.className} text-lg sm:text-xl text-white/85`}>
            Official Trailer
          </p>
        </div>
        <div className='flex flex-col gap-y-4'>
          {data.map(({ date, title, content }, index) => (
            <NewsComponent key={index} content={content} date={date} title={title} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
