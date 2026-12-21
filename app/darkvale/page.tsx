'use client'

import FloatingActionButton from '@/app/components/FloatingSocialButtons'
import ZenthosLogo from '@/app/icons/ZenthosLogo'
import VisitCounter from '@/app/components/VisitCounter'
import NextImage from 'next/image'
import NavBar from '@/app/components/NavBar';

interface GalleryItem {
  src: string;
  downloadUrl: string;
  alt: string;
  widthClass: string;
  width: number;
  height: number;
}

const POSTERS: GalleryItem[] = [
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_300/q_auto:eco/Poster_Portrait_txxiwg.jpg',
    downloadUrl: 'https://i.ibb.co/nDTmgv8/Poster-Portrait.jpg',
    alt: 'Darkvale portrait poster',
    widthClass: 'w-[300px]',
    width: 300,
    height: 450,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/Poster_Landscape_bxrn3s.jpg',
    downloadUrl: 'https://i.ibb.co/HXH4TYq/Poster-Landscape.jpg',
    alt: 'Darkvale landscape poster',
    widthClass: 'w-[500px] max-w-full',
    width: 500,
    height: 281,
  },
];

const INGAME_FOOTAGE: GalleryItem[] = [
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/1_wnpkgm.png',
    downloadUrl: 'https://i.ibb.co/VCGdPqz/1.png',
    alt: 'Darkvale in-game footage 1',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/2_svziqb.png',
    downloadUrl: 'https://i.ibb.co/FhHCHTF/2.png',
    alt: 'Darkvale in-game footage 2',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/3_llvi5k.png',
    downloadUrl: 'https://i.ibb.co/CzzchkW/3.png',
    alt: 'Darkvale in-game footage 3',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/4_ziy4xl.png',
    downloadUrl: 'https://i.ibb.co/yffnTTS/4.png',
    alt: 'Darkvale in-game footage 4',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/5_jgs6up.png',
    downloadUrl: 'https://i.ibb.co/PtKgGNT/5.png',
    alt: 'Darkvale in-game footage 5',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/6_wsmczf.png',
    downloadUrl: 'https://i.ibb.co/6YRGBf0/6.png',
    alt: 'Darkvale in-game footage 6',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/7_y78ngt.png',
    downloadUrl: 'https://i.ibb.co/YWfh2PW/7.png',
    alt: 'Darkvale in-game footage 7',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_500/q_auto:eco/8_gcm06n.png',
    downloadUrl: 'https://i.ibb.co/VB4zzWM/8.png',
    alt: 'Darkvale in-game footage 8',
    widthClass: 'w-[450px] max-w-full',
    width: 450,
    height: 253,
  },
];

function MediaCard({ src, downloadUrl, alt, widthClass, width, height }: GalleryItem) {
  return (
    <div className="group relative overflow-hidden rounded-xl border-none bg-black/20">
      <NextImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`${widthClass} h-auto object-cover transition-transform duration-300 ease-out group-hover:scale-105`}
      />
      <div className="absolute inset-x-1 bottom-1 z-10 flex items-center justify-between overflow-hidden rounded-xl bg-black/20 px-3 py-2 backdrop-blur-md shadow-sm">
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-black/30 px-4 py-2 text-base text-white transition hover:bg-black/50"
        >
          Download
        </a>
      </div>
    </div>
  );
}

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
          <NextImage className="lg:w-2/6 md:w-3/6 w-5/6 object-cover object-center rounded" height={133} width={332} alt="DARKVALE logo" src="/static/darkvale.svg" />
        </div>
        <div className='flex justify-center text-red-800 font-light text-6xl mb-5 sm:text-8xl font-[Reborn] uppercase'>Coming Zoon</div>
        <div className='flex justify-center mb-5 font-light text-4xl uppercase'>Posters</div>
        <div className='flex flex-col justify-center items-center gap-4 mb-5'>
          {POSTERS.map((item) => (
            <MediaCard key={item.src} {...item} />
          ))}
        </div>
        <div className='flex justify-center mb-5 mt-8 font-light text-4xl uppercase'>Ingame Footage</div>
        <div className='flex flex-wrap justify-center gap-4'>
          {INGAME_FOOTAGE.map((item) => (
            <MediaCard key={item.src} {...item} />
          ))}
        </div>
      </section>
      <div className='flex justify-center py-5'><VisitCounter /></div>
    </div>
  )
}

export default DarkvalePage
