'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, Expand, Loader2, X } from 'lucide-react'
import FloatingActionButton from '@/app/components/FloatingSocialButtons'
import ZenthosLogo from '@/app/icons/ZenthosLogo'
import VisitCounter from '@/app/components/VisitCounter'
import NextImage from 'next/image'
import NavBar from '@/app/components/NavBar';

interface GalleryItem {
  src: string;
  downloadUrl: string;
  alt: string;
  label: string;
  category: 'Poster' | 'Screenshot';
  aspectClass: string;
  width: number;
  height: number;
}

const POSTERS: GalleryItem[] = [
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_600/q_auto:good/Poster_Portrait_txxiwg.jpg',
    downloadUrl: 'https://i.ibb.co/nDTmgv8/Poster-Portrait.jpg',
    alt: 'Darkvale portrait poster',
    label: 'Portrait Poster',
    category: 'Poster',
    aspectClass: 'aspect-[2/3]',
    width: 600,
    height: 900,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_900/q_auto:good/Poster_Landscape_bxrn3s.jpg',
    downloadUrl: 'https://i.ibb.co/HXH4TYq/Poster-Landscape.jpg',
    alt: 'Darkvale landscape poster',
    label: 'Landscape Poster',
    category: 'Poster',
    aspectClass: 'aspect-video',
    width: 900,
    height: 506,
  },
];

const INGAME_FOOTAGE: GalleryItem[] = [
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/1_wnpkgm.png',
    downloadUrl: 'https://i.ibb.co/VCGdPqz/1.png',
    alt: 'Darkvale in-game footage 1',
    label: 'Screenshot 01',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/2_svziqb.png',
    downloadUrl: 'https://i.ibb.co/FhHCHTF/2.png',
    alt: 'Darkvale in-game footage 2',
    label: 'Screenshot 02',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/3_llvi5k.png',
    downloadUrl: 'https://i.ibb.co/CzzchkW/3.png',
    alt: 'Darkvale in-game footage 3',
    label: 'Screenshot 03',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/4_ziy4xl.png',
    downloadUrl: 'https://i.ibb.co/yffnTTS/4.png',
    alt: 'Darkvale in-game footage 4',
    label: 'Screenshot 04',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/5_jgs6up.png',
    downloadUrl: 'https://i.ibb.co/PtKgGNT/5.png',
    alt: 'Darkvale in-game footage 5',
    label: 'Screenshot 05',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/6_wsmczf.png',
    downloadUrl: 'https://i.ibb.co/6YRGBf0/6.png',
    alt: 'Darkvale in-game footage 6',
    label: 'Screenshot 06',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/7_y78ngt.png',
    downloadUrl: 'https://i.ibb.co/YWfh2PW/7.png',
    alt: 'Darkvale in-game footage 7',
    label: 'Screenshot 07',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
  {
    src: 'https://res.cloudinary.com/dzgjua0zm/image/upload/w_700/q_auto:eco/8_gcm06n.png',
    downloadUrl: 'https://i.ibb.co/VB4zzWM/8.png',
    alt: 'Darkvale in-game footage 8',
    label: 'Screenshot 08',
    category: 'Screenshot',
    aspectClass: 'aspect-video',
    width: 700,
    height: 394,
  },
];

const ALL_MEDIA: GalleryItem[] = [...POSTERS, ...INGAME_FOOTAGE];

// Large preview from the same Cloudinary source as the thumbnail (never upscaled)
const getPreviewSrc = (src: string) =>
  src.replace(/w_\d+\/q_auto:\w+/, 'w_1920,c_limit/q_auto:good');

function MediaCard({
  item,
  onPreview,
  className = '',
}: {
  item: GalleryItem;
  onPreview: () => void;
  className?: string;
}) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 backdrop-blur-sm transition-colors duration-300 hover:border-gold/50 ${className}`.trim()}
    >
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Preview ${item.label}`}
        className={`relative block w-full overflow-hidden bg-black ${item.aspectClass} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold/80`}
      >
        <NextImage
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-contain transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/80 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
          <Expand size={14} aria-hidden="true" />
        </span>
      </button>

      <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2.5">
        <p className="min-w-0 truncate text-sm font-medium text-ivory">
          {item.label}
        </p>
        <a
          href={item.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Download ${item.label}`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-ivory transition-colors hover:border-gold/60 hover:bg-red-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80"
        >
          <Download size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

const DarkvalePage = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % ALL_MEDIA.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + ALL_MEDIA.length) % ALL_MEDIA.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? ALL_MEDIA[selectedIndex] : null;

  // Result of the last preview request; anything not matching the active image is still loading
  const [preview, setPreview] = useState<{ src: string; failed: boolean } | null>(null);
  const previewSrc = activeItem ? getPreviewSrc(activeItem.src) : null;
  const isLoading = preview?.src !== previewSrc;
  const hasFailed = !isLoading && preview?.failed === true;

  return (
    <div
      className="relative min-h-screen bg-fixed bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: "url('https://res.cloudinary.com/dzgjua0zm/image/upload/h_1080,w_1920/q_auto:eco/5_jgs6up.png')" }}
    >
      <div
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-black/55 via-black/70 to-black/90"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <NavBar className='pt-8' />
        <FloatingActionButton />

        <section className="text-white body-font">
          <div className="container mx-auto flex px-5 pt-12 sm:pt-16 items-center justify-center flex-col text-center">
            <ZenthosLogo width={200} className='mb-8' />
            <NextImage
              className="lg:w-2/6 md:w-3/6 w-5/6 object-cover object-center rounded"
              height={133}
              width={332}
              alt="DARKVALE logo"
              src="/static/darkvale.svg"
            />
          </div>

          <div className='flex justify-center text-center text-red-700 font-light text-5xl sm:text-7xl md:text-8xl mt-2 mb-12 font-[Reborn] uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]'>
            Coming Zoon
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12 pb-8">
            <div>
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-3">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-red-600" aria-hidden="true" />
                  <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-wider text-white">
                    Posters
                  </h2>
                </div>
                <span className="text-xs uppercase tracking-widest text-white/50">
                  {POSTERS.length} Items
                </span>
              </div>

              {/* Column widths follow the 2:3 and 16:9 ratios, so both posters are the same height */}
              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] gap-5 items-start">
                <MediaCard
                  item={POSTERS[0]}
                  onPreview={() => setSelectedIndex(0)}
                  className="mx-auto w-full max-w-[340px] md:max-w-none"
                />
                <MediaCard
                  item={POSTERS[1]}
                  onPreview={() => setSelectedIndex(1)}
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-3">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-red-600" aria-hidden="true" />
                  <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-wider text-white">
                    In-Game Footage
                  </h2>
                </div>
                <span className="text-xs uppercase tracking-widest text-white/50">
                  {INGAME_FOOTAGE.length} Items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {INGAME_FOOTAGE.map((item, index) => (
                  <MediaCard
                    key={item.src}
                    item={item}
                    onPreview={() => setSelectedIndex(POSTERS.length + index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className='flex justify-center py-6'>
          <VisitCounter />
        </div>
      </div>

      {activeItem && selectedIndex !== null && (
        <dialog
          open
          aria-label={activeItem.label}
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-transparent p-3 sm:p-6"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close preview"
            tabIndex={-1}
            className="fixed inset-0 bg-black/90 backdrop-blur-md cursor-default"
          />

          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close preview"
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition hover:border-red-500/50 hover:bg-black hover:text-white cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setSelectedIndex((selectedIndex - 1 + ALL_MEDIA.length) % ALL_MEDIA.length)}
            aria-label="Previous image"
            className="absolute left-2 sm:left-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition hover:border-red-500/50 hover:bg-black hover:text-white cursor-pointer"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <div
            className="relative z-10 flex max-h-[88vh] w-full max-w-5xl flex-col items-center gap-4 px-10 sm:px-14"
          >
            <div className="relative flex min-h-[40vh] max-h-[74vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
              {isLoading && (
                <output className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-sm text-ivory/70">
                  <Loader2 size={32} className="animate-spin text-gold" aria-hidden="true" />
                  <span>Loading image…</span>
                </output>
              )}
              {hasFailed && (
                <p role="alert" className="absolute px-4 text-center text-sm text-ivory/70">
                  This image couldn’t load. Close the preview and try again.
                </p>
              )}
              {previewSrc && (
                <NextImage
                  key={activeItem.src}
                  src={previewSrc}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  unoptimized
                  onLoad={() => setPreview({ src: getPreviewSrc(activeItem.src), failed: false })}
                  onError={() => setPreview({ src: getPreviewSrc(activeItem.src), failed: true })}
                  className={`max-h-[74vh] w-auto max-w-full object-contain transition-opacity duration-300 ${isLoading || hasFailed ? 'opacity-0' : 'opacity-100'}`}
                />
              )}
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-2.5 backdrop-blur-md">
              <div>
                <p className="text-sm font-medium text-white">{activeItem.label}</p>
                <p className="text-xs text-white/50">
                  {activeItem.category} &bull; {selectedIndex + 1} / {ALL_MEDIA.length}
                </p>
              </div>
              <a
                href={activeItem.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-red-500/50 bg-red-900/60 px-4 py-2 text-xs sm:text-sm font-medium text-white transition hover:bg-red-800/80 hover:border-red-400/70"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Original</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedIndex((selectedIndex + 1) % ALL_MEDIA.length)}
            aria-label="Next image"
            className="absolute right-2 sm:right-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition hover:border-red-500/50 hover:bg-black hover:text-white cursor-pointer"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </dialog>
      )}
    </div>
  )
}

export default DarkvalePage
