import NewsComponent from '../../components/NewsComponent';
import { notoSerif } from '../../fonts/fonts';

const NEWS_ITEMS = [
  {
    date: '27th Dec 2025',
    title: 'Game Update',
    content: '3D Model Creation in Blender',
  },
  {
    date: '10th Sep 2025',
    title: 'Dev Update',
    content: 'Unity Animation Rigging',
  },
  {
    date: '10th Oct 2024',
    title: 'Dev Update',
    content: 'Darkvale Game Development',
  },
];

const page = () => {
  return (
    <main className='mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col gap-y-6 px-4 sm:px-6 py-8 sm:py-12'>
      <div className='text-center'>
        <h1 className={`${notoSerif.className} text-3xl sm:text-4xl font-medium uppercase tracking-wide text-white`}>
          Studio News &amp; Devlogs
        </h1>
        <p className={`${notoSerif.className} mt-2 text-sm sm:text-base text-white/70`}>
          Latest progress updates from the Zenthos Games team.
        </p>
      </div>
      <div className='flex flex-col gap-y-4'>
        {NEWS_ITEMS.map((item) => (
          <NewsComponent key={item.content} {...item} />
        ))}
      </div>
    </main>
  )
}

export default page
