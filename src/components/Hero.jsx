import { useState, useEffect } from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { LINKS } from '../constants/links';

const HERO_PHOTOS = [
  {
    src: '/media/funcional.webp',
    alt: 'Clase de entrenamiento funcional en MR Entrenamiento, Morón',
  },
  {
    src: '/media/lugar-1.jpg',
    alt: 'Recepción y logo de MR Entrenamiento en Santamarina 649, Morón',
  },
  {
    src: '/media/lugar-2.jpg',
    alt: 'Sector de musculación y prensa en MR Entrenamiento',
  },
  {
    src: '/media/lugar-3.jpg',
    alt: 'Zona de barras y kettlebells en MR Entrenamiento',
  },
];

export default function Hero() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % HERO_PHOTOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-16 min-h-[88vh] sm:min-h-[92vh] flex items-end overflow-hidden bg-[#0B0D0E]"
    >
      {/* Real gym photos rotating automatically */}
      {HERO_PHOTOS.map((photo, idx) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
            idx === activePhoto ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E] via-[#0B0D0E]/60 to-black/30" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20 pt-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4EC5C1] tracking-wide mb-3">
            <MapPin className="w-4 h-4 shrink-0" />
            Santamarina 649, Morón
          </p>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[64px] text-white tracking-tight leading-[1.02]">
            Potenciá tu rendimiento y mejorá tu salud.
          </h1>

          <p className="mt-4 text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
            Rutinas 100% personalizadas, clases de funcional y profes que te acompañan en cada entrenamiento.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#4EC5C1] hover:bg-[#3eb3af] text-[#0B0D0E] font-semibold text-sm transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Ir a Instagram
            </a>

            <a
              href={LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium text-sm transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#4EC5C1]" />
              Cómo llegar
            </a>
          </div>

          {/* Discreet photo indicator */}
          <div className="mt-8 flex items-center gap-2">
            {HERO_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActivePhoto(idx)}
                aria-label={`Ver foto ${idx + 1} del gimnasio`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activePhoto
                    ? 'w-8 bg-[#4EC5C1]'
                    : 'w-4 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
