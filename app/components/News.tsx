import { YouTubeEmbed } from '@next/third-parties/google'
import NewsComponent from './NewsComponent'
import { notoSerif } from '../fonts/fonts'

const data = [
  { date: '10th Oct 2024', title: 'Dev Update', content: 'Darkvale Game Development' },
  { date: '10th Sep 2025', title: 'Dev Update', content: 'Unity Animation Rigging' },
  { date: '27th Dec 2025', title: 'Game Update', content: '3D Model Creation in Blender' },
]

const News = () => (
  <section className="mx-auto my-10 grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
    <div className="min-w-0">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.3em] text-red-300">From the studio</p>
      <h2 className={`${notoSerif.className} mb-5 text-2xl text-white sm:text-3xl`}>Latest News</h2>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl [&_iframe]:aspect-video [&_iframe]:h-auto [&_iframe]:w-full">
        <YouTubeEmbed videoid="87jY6ViRebI" params="controls=1&rel=0" />
      </div>
      <p className="mt-3 text-sm text-white/50">The official DARKVALE trailer</p>
    </div>
    <div className="flex min-w-0 flex-col gap-3">
      {data.map(({ date, title, content }, index) => <NewsComponent key={`${date}-${index}`} content={content} date={date} title={title} />)}
    </div>
  </section>
)

export default News
