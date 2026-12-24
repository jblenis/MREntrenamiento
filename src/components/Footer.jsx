import { Instagram, Facebook, MapPin } from 'lucide-react';
import { LINKS } from '../constants/links';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <div className="flex items-center gap-3">
          <img
            src="/media/logo-mr.jpg"
            alt="MR Entrenamiento"
            className="w-7 h-7 rounded-full object-cover bg-white border border-white/15"
          />
          <span className="text-zinc-200 font-medium">MR Entrenamiento</span>
          <span className="text-zinc-600">·</span>
          <span>Santamarina 649, Morón</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            Instagram
          </a>
          <a
            href={LINKS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Facebook className="w-3.5 h-3.5" />
            Facebook
          </a>
          <a
            href={LINKS.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
