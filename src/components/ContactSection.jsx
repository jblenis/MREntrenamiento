import { MapPin, Instagram, Facebook, ExternalLink } from 'lucide-react';
import { LINKS } from '../constants/links';

export default function ContactSection() {
  return (
    <section id="contacto" className="scroll-mt-20 sm:scroll-mt-24 pb-20 sm:pb-28 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Direct Contact & Social Links */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4EC5C1]">
              Contacto y ubicación
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Pasate a conocernos o escribinos.
            </h2>
            <p className="mt-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
              Escribinos por redes para consultar por rutinas personalizadas, clases de funcional o vení directo al gimnasio.
            </p>
          </div>

          <div className="border-t border-white/10 pt-5">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <MapPin className="w-4 h-4 text-[#4EC5C1] shrink-0" />
              Santamarina 649, Morón, Buenos Aires
            </div>
          </div>

          {/* Clean Links List */}
          <div className="border-t border-white/10 divide-y divide-white/10">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between text-zinc-200 hover:text-white transition-colors group"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <Instagram className="w-4 h-4 text-[#4EC5C1]" />
                Instagram · @mrentrenamiento
              </span>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
            </a>

            <a
              href={LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between text-zinc-200 hover:text-white transition-colors group"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <Facebook className="w-4 h-4 text-[#4EC5C1]" />
                Facebook · MR Entrenamiento
              </span>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
            </a>
          </div>

          <div className="pt-2">
            <a
              href={LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#4EC5C1] hover:bg-[#3eb3af] text-[#0B0D0E] font-semibold text-sm transition-colors"
            >
              Abrir en Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right: Single Location Map */}
        <div className="lg:col-span-7">
          <div className="rounded-lg overflow-hidden border border-white/10 bg-zinc-950 h-[340px] sm:h-[420px]">
            <iframe
              title="Ubicación de MR Entrenamiento en Santamarina 649, Morón"
              src="https://maps.google.com/maps?q=MR%20entrenamiento%20Santamarina%20649,%20Moron,%20Buenos%20Aires&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 map-dark-filter"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
