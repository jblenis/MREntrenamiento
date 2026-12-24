import { Clock } from 'lucide-react';

const SCHEDULES = [
  {
    label: 'Lunes a Viernes',
    slots: [
      { name: 'Turno mañana', hours: '08:00 a 12:00 hs' },
      { name: 'Turno tarde / noche', hours: '15:30 a 21:00 hs' },
    ],
  },
  {
    label: 'Sábados',
    slots: [{ name: 'Turno mañana', hours: '08:00 a 12:00 hs' }],
  },
  {
    label: 'Clases de Funcional',
    slots: [{ name: 'Lunes, Miércoles y Viernes', hours: '18:00 a 19:00 hs' }],
  },
];

export default function ScheduleSection() {
  return (
    <section
      id="horarios"
      className="scroll-mt-20 sm:scroll-mt-24 pb-20 sm:pb-28 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="border-t border-white/10 pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#4EC5C1]">
            <Clock className="w-3.5 h-3.5" />
            Horarios
          </p>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Cuándo podés entrenar.
          </h2>
        </div>

        <p className="text-sm text-zinc-400">
          Santamarina 649, Morón
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
        {SCHEDULES.map((block) => (
          <div
            key={block.label}
            className="py-7 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col gap-4"
          >
            <h3 className="font-display font-bold text-xl text-white">
              {block.label}
            </h3>

            <div className="space-y-3">
              {block.slots.map((slot) => (
                <div key={slot.name} className="flex flex-col gap-0.5">
                  <span className="text-xs uppercase tracking-wider text-zinc-400">
                    {slot.name}
                  </span>
                  <span className="text-base font-medium text-[#4EC5C1] tabular-nums">
                    {slot.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
