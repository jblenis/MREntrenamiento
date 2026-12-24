import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, ArrowUpRight, MapPin } from 'lucide-react';
import { LINKS } from '../constants/links';

const NAV_LINKS = [
  { num: '01', label: 'Inicio', href: '#inicio' },
  { num: '02', label: 'MR', href: '#mr' },
  { num: '03', label: 'Horarios', href: '#horarios' },
  { num: '04', label: 'Opiniones', href: '#opiniones' },
  { num: '05', label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const wasOpen = open;
    if (wasOpen) {
      document.body.style.overflow = '';
      setOpen(false);
    }

    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (!target) return;

    const scrollToTarget = () => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (wasOpen) {
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToTarget);
      });
    } else {
      scrollToTarget();
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#0B0D0E]/95 backdrop-blur-md border-b border-white/10 will-change-transform">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src="/media/logo-mr.jpg"
              alt="MR Entrenamiento"
              className="w-9 h-9 rounded-full object-cover bg-white border border-white/15"
            />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
              MR Entrenamiento
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm text-zinc-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/15 text-xs font-medium text-zinc-200 hover:border-[#4EC5C1] hover:text-white transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#4EC5C1]" />
              Instagram
            </a>

            <a
              href={LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/15 text-xs font-medium text-zinc-200 hover:border-[#4EC5C1] hover:text-white transition-colors"
            >
              <Facebook className="w-3.5 h-3.5 text-[#4EC5C1]" />
              Facebook
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/20 bg-zinc-900 text-xs font-medium text-white hover:border-[#4EC5C1] transition-colors"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
            >
              {open ? (
                <>
                  <X className="w-4 h-4 text-[#4EC5C1]" />
                  Cerrar
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4 text-[#4EC5C1]" />
                  Menú
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Semi-transparent High-Contrast Editorial Mobile Overlay Menu */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0B0D0E]/55 backdrop-blur-md border-t border-white/10 flex flex-col justify-between px-6 py-8 overflow-y-auto">
          <nav className="divide-y divide-zinc-800 border-t border-b border-zinc-800" aria-label="Menú móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group py-5 flex items-center justify-between text-white active:bg-zinc-900/60"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-semibold tabular-nums text-[#4EC5C1]">
                    {link.num}
                  </span>
                  <span className="font-display font-bold text-2xl tracking-tight text-white group-hover:text-[#4EC5C1] transition-colors">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-[#4EC5C1] transition-colors" />
              </a>
            ))}
          </nav>

          <div className="pt-6 flex items-center justify-between text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#4EC5C1]" />
              Santamarina 649, Morón
            </span>
            <span className="text-zinc-400">MR Entrenamiento</span>
          </div>
        </div>
      )}
    </>
  );
}
