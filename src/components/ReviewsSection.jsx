import { useState, useRef } from 'react';
import { Star, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { LINKS } from '../constants/links';

const REVIEWS = [
  {
    name: 'Mariana',
    stars: 5,
    text: 'Ambiente re buena onda. Te sentís cómodo desde el primer día, con buena energía y gente copada. Los profes son unos genios, re atentos, te acompañan en toda la rutina, te explican con paciencia y te motivan a dar lo mejor. Super recomendable!!',
  },
  {
    name: 'Facundo',
    stars: 5,
    text: 'Un ambiente súper cómodo e ideal para entrenar. Sus profes Emma, Emi y Lu son una masa, siempre están ahí para darte una mano y explicarte todo. Empecé hace 2 meses y nunca me había pasado de tener ganas de venir todos los días.',
  },
  {
    name: 'Julieta',
    stars: 5,
    text: 'Deje de ir a gimnasios hace un montón de tiempo y hasta llegué a decir que odiaba por el simple hecho de que ningún entrenador te da la atención que corresponde. Y acá en MR me siento recontra cómoda y feliz, siempre está Ema, Fran o Emi acompañándome en mis rutinas y ejercicios y son super super atentos, la personalización es impecable! Gracias.',
  },
  {
    name: 'Victoria',
    stars: 5,
    text: 'Hace 5 años que voy. La calidez humana es excepcional. No podría haber sido tan perseverante si no fuera por el trato familiar de los profes, que te hacen sentir en casa. Es un ambiente cuidado, en donde cada uno va a entrenar a su manera priorizando la salud corporal más que la estética.',
  },
  {
    name: 'Ignacio',
    stars: 5,
    text: 'Excelente lugar para entrenar. La calidad de los profes es excelente, te acompañan, te enseñan y te potencian a superarte cada vez más. El cambio que genere en 2 meses fue increíble. Vengan a entrenar, el que no tiene el hábito es el lugar ideal para arrancar.',
  },
  {
    name: 'Anabella',
    stars: 5,
    text: 'Excelente espacio para entrenar! Los profes son profesionales, atentos, pacientes... Unos genios! El ambiente es super cálido y familiar. Me siento muy cómoda entrenando acá, con una rutina personalizada de acuerdo a los objetivos de cada uno y con un seguimiento comprometido de todos los profes.',
  },
  {
    name: 'Esme',
    stars: 5,
    text: 'Me encanta el lugar! Todos puntos a favor: limpio y bien mantenido, profes capacitados siempre pendientes para corregir posturas y evitar lesiones, buen clima, buenas vibras. Si sos de zona oeste, Castelar o Morón es ideal! Lo recomiendo!',
  },
  {
    name: 'Lucia',
    stars: 5,
    text: 'Tiene diversidad de material, un ambiente cómodo y con profes que realmente se comprometen con el proceso del alumno. Lo que más destaco es el seguimiento personalizado: se toman el tiempo de acompañar a cada uno, resolver dudas, corregir la técnica.',
  },
  {
    name: 'Maria Laura',
    stars: 5,
    text: 'Si buscas tomar las riendas de tu cuerpo y recuperar tu salud como yo, es el lugar correcto! El profesionalismo, la calidez, la infraestructura y la alegría hacen de este lugar, mi lugar! Entrenamiento super personalizado, horarios que sirven! Son 10/10 para mi!!',
  },
  {
    name: 'Luciano',
    stars: 5,
    text: 'Excelente lugar, buena ubicación, con un clima super familiar y amigable. Muy completo para entrenar de manera personalizada y conseguir estar en forma y sentirse cómodo. Los profes siempre atentos y de buen humor ayudan a sacar lo mejor en cada entrenamiento.',
  },
  {
    name: 'María Carla',
    stars: 5,
    text: 'Un lugar tranquilo para entrenar y compartir, un clima muy agradable y bien equipado. Los profes son unos genios! Muy profesionales, atentos y amables. Recomiendo.',
  },
  {
    name: 'Lorenzo',
    stars: 5,
    text: 'Profes re copados, tiene muchas cosas para poder entrenar como te guste, buenos gustos musicales, los profes te ayudan y corrigen si no te sale algo. 10/10 El mejor gimnasio.',
  },
];

export default function ReviewsSection() {
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.85);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="opiniones"
      className="scroll-mt-20 sm:scroll-mt-24 pb-20 sm:pb-28 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="border-t border-white/10 pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4EC5C1]">
            Opiniones en Google Maps
          </p>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Qué dicen quienes entrenan acá.
          </h2>
        </div>

        <p className="text-sm text-zinc-400">
          Experiencias de quienes entrenan en MR
        </p>
      </div>

      {/* Mobile: Horizontal swipeable track + discrete arrows */}
      <div className="mt-8 md:hidden">
        <div
          ref={trackRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 touch-pan-x overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="snap-start shrink-0 w-[82vw] max-w-[320px] border-t border-b border-white/10 py-6 pr-4 flex flex-col justify-between gap-5"
            >
              <p className="text-sm text-zinc-300 leading-relaxed">
                “{review.text}”
              </p>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-sm font-medium text-white">
                  {review.name}
                </span>
                <div
                  className="flex items-center gap-0.5 text-[#4EC5C1]"
                  aria-label={`${review.stars} de 5 estrellas`}
                >
                  {Array.from({ length: review.stars }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            Deslizá o usá las flechas para ver más
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Opinión anterior"
              className="p-2 rounded-md border border-white/15 text-zinc-300 hover:border-[#4EC5C1] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Siguiente opinión"
              className="p-2 rounded-md border border-white/15 text-zinc-300 hover:border-[#4EC5C1] hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: 3-Column Grid separated by thin lines */}
      <div className="hidden md:grid mt-10 grid-cols-3 border-t border-white/10">
        {(showAllDesktop ? REVIEWS : REVIEWS.slice(0, 6)).map((review) => (
          <article
            key={review.name}
            className="py-7 px-6 [&:nth-child(3n+1)]:pl-0 [&:nth-child(3n)]:pr-0 border-b border-white/10 border-r [&:nth-child(3n)]:border-r-0 flex flex-col justify-between gap-5"
          >
            <p className="text-[15px] text-zinc-300 leading-relaxed">
              “{review.text}”
            </p>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-sm font-medium text-white">
                {review.name}
              </span>
              <div
                className="flex items-center gap-0.5 text-[#4EC5C1]"
                aria-label={`${review.stars} de 5 estrellas`}
              >
                {Array.from({ length: review.stars }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setShowAllDesktop((prev) => !prev)}
          className="hidden md:inline-block text-sm text-zinc-400 hover:text-white transition-colors underline underline-offset-4 decoration-white/20"
        >
          {showAllDesktop
            ? 'Ver menos reseñas'
            : `Leer ${REVIEWS.length - 6} reseñas más`}
        </button>

        <a
          href={LINKS.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 text-sm font-medium text-zinc-200 hover:border-[#4EC5C1] hover:text-white transition-colors md:ml-auto"
        >
          Ver todas en Google Maps
          <ExternalLink className="w-3.5 h-3.5 text-[#4EC5C1]" />
        </a>
      </div>
    </section>
  );
}
