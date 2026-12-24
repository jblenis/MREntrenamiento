import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

const FEATURED_PHOTOS = [
  {
    src: '/media/equipo-mr.webp',
    alt: 'El equipo de MR Entrenamiento en recepción',
    label: 'El equipo en recepción',
    objectPosition: 'center 22%',
  },
  {
    src: '/media/funcional.webp',
    alt: 'Clase de entrenamiento funcional en MR Entrenamiento',
    label: 'Clases de funcional',
    objectPosition: 'center center',
  },
];

const SPACE_PHOTOS = [
  {
    src: '/media/lugar-2.jpg',
    alt: 'Prensa de piernas y sector de musculación',
    label: 'Musculación y fuerza',
  },
  {
    src: '/media/lugar-3.jpg',
    alt: 'Barra olímpica, kettlebells y pizarrón de funcional',
    label: 'Zona de barras y kettlebells',
  },
  {
    src: '/media/lugar-5.jpg',
    alt: 'Banco plano y polea dorsal',
    label: 'Equipamiento de fuerza',
  },
  {
    src: '/media/lugar-6.jpg',
    alt: 'Bicicletas de spinning y lockers',
    label: 'Cardio y vestuario',
  },
  {
    src: '/media/lugar-7.jpg',
    alt: 'Bancos inclinados y poleas',
    label: 'Salón principal',
  },
  {
    src: '/media/lugar-4.jpg',
    alt: 'Bandas elásticas y accesorios de funcional',
    label: 'Accesorios y movilidad',
  },
];

const TRAINING_VIDEOS = [
  {
    src: '/media/clases-funcional.mp4',
    poster: '/media/funcional.webp',
    label: 'Clases de funcional',
  },
  {
    src: '/media/llegando-al-gym.mp4',
    poster: '/media/lugar-1.jpg',
    label: 'Llegando al gym',
  },
  {
    src: '/media/resumen-oktubre.mp4',
    poster: '/media/lugar-3.jpg',
    label: 'Clases y comunidad',
  },
  {
    src: '/media/resumen-noviembre.mp4',
    poster: '/media/lugar-2.jpg',
    label: 'Entrenamiento diario',
  },
];

function AutoPauseVideo({ src, poster, label }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden rounded-lg bg-zinc-900 aspect-[4/5]">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-3 left-3.5 text-xs sm:text-sm font-medium text-white pointer-events-none">
        {label}
      </span>
    </div>
  );
}

export default function GymSection() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section
      id="mr"
      className="pt-12 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Editorial Intro */}
      <div className="border-t border-white/10 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4EC5C1]">
            MR
          </p>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Rutinas 100% personalizadas y seguimiento real.
          </h2>
        </div>

        <div className="lg:col-span-7 text-zinc-300 text-base leading-relaxed">
          <p>
            En MR Entrenamiento trabajamos con rutinas adaptadas a vos y clases de funcional pensadas para mejorar tu rendimiento y tu salud, sin importar tu punto de partida.
          </p>
        </div>
      </div>

      {/* Featured Gallery */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:h-[420px] lg:h-[460px]">
        <button
          type="button"
          onClick={() => setSelectedPhoto(FEATURED_PHOTOS[0])}
          className="md:col-span-6 group relative w-full h-full overflow-hidden rounded-lg bg-zinc-900 aspect-[4/3] md:aspect-auto text-left focus:outline-none focus:ring-1 focus:ring-[#4EC5C1]"
        >
          <img
            src={FEATURED_PHOTOS[0].src}
            alt={FEATURED_PHOTOS[0].alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ objectPosition: FEATURED_PHOTOS[0].objectPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 text-xs sm:text-sm font-medium text-white">
            {FEATURED_PHOTOS[0].label}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedPhoto(FEATURED_PHOTOS[1])}
          className="md:col-span-6 group relative w-full h-full overflow-hidden rounded-lg bg-zinc-900 aspect-[4/3] md:aspect-auto text-left focus:outline-none focus:ring-1 focus:ring-[#4EC5C1]"
        >
          <img
            src={FEATURED_PHOTOS[1].src}
            alt={FEATURED_PHOTOS[1].alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ objectPosition: FEATURED_PHOTOS[1].objectPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 text-xs sm:text-sm font-medium text-white">
            {FEATURED_PHOTOS[1].label}
          </span>
        </button>
      </div>

      {/* Equipment & Spaces Grid */}
      <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {SPACE_PHOTOS.map((photo) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setSelectedPhoto(photo)}
            className="group relative w-full overflow-hidden rounded-lg bg-zinc-900 aspect-square text-left focus:outline-none focus:ring-1 focus:ring-[#4EC5C1]"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-2.5 left-3 right-3 text-[11px] sm:text-xs font-medium text-zinc-100 leading-tight">
              {photo.label}
            </span>
          </button>
        ))}
      </div>

      {/* Así se entrena — Vertical Video Strip */}
      <div className="mt-16 border-t border-white/10 pt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4EC5C1]">
              Así se entrena
            </p>
            <h3 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              El día a día en Santamarina 649.
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400">
            Videos reales de nuestras clases y alumnos
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {TRAINING_VIDEOS.map((video) => (
            <AutoPauseVideo
              key={video.src}
              src={video.src}
              poster={video.poster}
              label={video.label}
            />
          ))}
        </div>
      </div>

      {/* Simple Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-11 right-0 p-2 text-zinc-300 hover:text-white"
              aria-label="Cerrar imagen"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="w-full max-h-[82vh] object-contain rounded-lg bg-black"
            />
            <p className="mt-3 text-sm text-zinc-300 text-center">
              {selectedPhoto.label}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
