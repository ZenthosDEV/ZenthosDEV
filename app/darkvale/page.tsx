'use client'

import FloatingActionButton from '@/app/components/FloatingSocialButtons'
import ZenthosLogo from '@/app/icons/ZenthosLogo'
import VisitCounter from '@/app/components/VisitCounter'
import NextImage from 'next/image'
import NavBar from '@/app/components/NavBar';

const posters = [
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_300/q_auto:eco/Poster_Portrait_txxiwg.jpg',
    downloadUrl: 'https://i.ibb.co/nDTmgv8/Poster-Portrait.jpg',
    alt: 'Darkvale portrait poster',
    width: 300,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/Poster_Landscape_bxrn3s.jpg',
    downloadUrl: 'https://i.ibb.co/HXH4TYq/Poster-Landscape.jpg',
    alt: 'Darkvale landscape poster',
    width: 500,
  },
]

const footage = [
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/1_wnpkgm.png',
    downloadUrl: 'https://i.ibb.co/VCGdPqz/1.png',
    alt: 'Darkvale ingame footage 1',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/2_svziqb.png',
    downloadUrl: 'https://i.ibb.co/FhHCHTF/2.png',
    alt: 'Darkvale ingame footage 2',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/3_llvi5k.png',
    downloadUrl: 'https://i.ibb.co/CzzchkW/3.png',
    alt: 'Darkvale ingame footage 3',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/4_ziy4xl.png',
    downloadUrl: 'https://i.ibb.co/yffnTTS/4.png',
    alt: 'Darkvale ingame footage 4',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/5_jgs6up.png',
    downloadUrl: 'https://i.ibb.co/PtKgGNT/5.png',
    alt: 'Darkvale ingame footage 5',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/6_wsmczf.png',
    downloadUrl: 'https://i.ibb.co/6YRGBf0/6.png',
    alt: 'Darkvale ingame footage 6',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/7_y78ngt.png',
    downloadUrl: 'https://i.ibb.co/YWfh2PW/7.png',
    alt: 'Darkvale ingame footage 7',
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/8_gcm06n.png',
    downloadUrl: 'https://i.ibb.co/VB4zzWM/8.png',
    alt: 'Darkvale ingame footage 8',
  },
]

const MediaCard = ({
  src,
  downloadUrl,
  alt,
  width,
}: {
  src: string
  downloadUrl: string
  alt: string
  width: number
}) => (
  <div className="group relative overflow-hidden rounded-xl border-none bg-black/20">
    {/* oxlint-disable-next-line nextjs/no-img-element */}
    <img
      src={src}
      alt={alt}
      width={width}
      className="block object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="absolute bottom-1 left-1 right-1 z-10 flex items-center justify-between overflow-hidden rounded-xl bg-black/30 px-3 py-1.5 backdrop-blur-md">
      <a
        href={downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg bg-black/20 px-4 py-1.5 text-base text-white transition-colors hover:bg-blue-500/40"
      >
        Download
      </a>
    </div>
  </div>
)

const DarkvalePage = () => {
  return (
    <div
      className="min-h-screen bg-fixed bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: "url('https://res.cloudinary.com/dzgjua0zm/image/upload/h_1080,w_1920/q_auto:eco/5_jgs6up.png')" }}
    >
      <NavBar className='pt-8' />
      <FloatingActionButton />
      <section className="text-white body-font">
        <div className="container mx-auto flex px-5 pt-16 items-center justify-center flex-col">
          <ZenthosLogo width={200} className='mb-8' />
          <NextImage className="lg:w-2/6 md:w-3/6 w-5/6 object-cover object-center rounded" height={133} width={332} alt="hero" src="/static/darkvale.svg" />
        </div>
        <div className='flex justify-center text-red-800 font-light text-6xl mb-5 sm:text-8xl font-[Reborn] uppercase'>Coming Zoon</div>
        <div className='flex justify-center mb-5 font-light text-4xl uppercase'>Posters</div>
        <div className='flex flex-col justify-center items-center gap-4 mb-5'>
          {posters.map((poster) => (
            <MediaCard key={poster.downloadUrl} {...poster} />
          ))}
        </div>
        <div className='flex justify-center mb-5 mt-8 font-light text-4xl uppercase'>Ingame Footage</div>
        <div className='flex flex-wrap justify-center gap-4'>
          {footage.map((item) => (
            <MediaCard key={item.downloadUrl} {...item} width={450} />
          ))}
        </div>
      </section>
      <div className='flex justify-center py-5'><VisitCounter /></div>
    </div>
  )
}

export default DarkvalePage
