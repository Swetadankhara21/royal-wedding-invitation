'use client';

import { motion } from 'framer-motion';
import { CalendarDays, MapPin, Navigation, Shirt, Sparkles, SunDim, Heart, PartyPopper } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import type { WeddingData } from '@/data/wedding';
import { SectionHeading } from '@/components/shared/section-heading';
import { MandapIllustration } from '@/components/shared/mandap-illustration';
import { FlowerRain } from '@/components/shared/flower-rain';

type TimelineSectionProps = {
  data: WeddingData;
  onNext: () => void;
};

const iconMap = {
  mandap: Sparkles,
  sun: SunDim,
  sparkles: PartyPopper,
  heart: Heart,
};

export function TimelineSection({ data, onNext }: TimelineSectionProps) {
  return (
    <div className="relative min-h-[100svh] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.12),_transparent_30%),linear-gradient(180deg,_rgba(19,11,10,1),_rgba(35,18,16,1))]" />
      <div className="absolute inset-0 royal-pattern opacity-20" />
      <FlowerRain count={18} />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-7 sm:gap-8">
        <SectionHeading
          label="Wedding Functions"
          title="Royal Timeline"
          subtitle="Every ceremony arranged with elegance, from the sacred first ritual to the grand wedding night."
        />

        <div className="relative pl-3 sm:pl-5">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent sm:left-6" />
          <div className="space-y-6">
            {data.timeline.map((item, index) => {
              return (
                <TimelineCard
                  key={item.name}
                  item={item}
                  index={index}
                />
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm uppercase tracking-[0.3em] text-cream transition hover:bg-white/10"
        >
          Thank You
          <Sparkles className="h-4 w-4 text-gold" />
        </button>
      </div>
    </div>
  );
}

function TimelineCard({ item, index }: { item: WeddingData['timeline'][number]; index: number }) {
  const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Sparkles;
  const [cardRef, inView] = useInView({ threshold: 0.28, triggerOnce: true });

  return (
    <motion.article
      ref={cardRef}
      className="relative grid gap-4 pl-8 sm:pl-12"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 18 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
    >
      <div className="absolute left-0 top-8 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-maroon/85 text-gold shadow-glow sm:h-12 sm:w-12">
        <Icon className="h-5 w-5" />
      </div>
      <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,_rgba(255,248,238,0.06),_rgba(255,255,255,0.02))] p-4 shadow-royal backdrop-blur-xl sm:rounded-[2rem] sm:p-5">
        <div className={`rounded-[1.35rem] border border-white/10 bg-[linear-gradient(135deg,_rgba(123,17,19,0.22),_rgba(19,11,10,0.82))] p-4 sm:p-6`}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-[0.7rem] uppercase tracking-[0.3em] text-gold">
              Function {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-cream/55">{item.date}</span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
            <div className="space-y-4">
              <h3 className="font-display text-2xl tracking-[0.14em] text-cream sm:text-4xl">{item.name}</h3>
              <p className="max-w-2xl text-sm leading-7 text-cream/75">{item.description}</p>
            </div>

            <div className="rounded-[1.35rem] border border-gold/20 bg-gold/10 px-4 py-3 text-right backdrop-blur-md">
              <p className="text-[0.62rem] uppercase tracking-[0.35em] text-gold/80">Royal Chapter</p>
              <p className="mt-1 font-display text-lg tracking-[0.18em] text-cream">{item.venueCity}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
              <div className="flex items-center gap-2 text-gold">
                <CalendarDays className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.3em]">Date & Time</span>
              </div>
              <p className="mt-3 text-sm text-cream/85">{item.date}</p>
              <p className="text-sm text-cream/70">{item.time}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
              <div className="flex items-center gap-2 text-gold">
                <MapPin className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.3em]">Venue</span>
              </div>
              <p className="mt-3 text-sm text-cream/85">{item.venueName}</p>
              <p className="text-sm text-cream/70">{item.venueCity}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
            <div className="flex items-center gap-2 text-gold">
              <Shirt className="h-4 w-4" />
              <span className="text-xs uppercase tracking-[0.3em]">Dress Code</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.dressCode.map((dress) => (
                <span key={dress} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cream/75">
                  {dress}
                </span>
              ))}
              {item.extra?.map((detail) => (
                <span key={detail} className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs text-gold">
                  {detail}
                </span>
              ))}
            </div>
          </div>

          <a
            href={item.mapLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gradient-to-r from-gold/90 to-cream/90 px-5 py-3 text-[0.72rem] font-medium text-maroon transition hover:scale-[1.01] sm:text-sm"
          >
            <Navigation className="h-4 w-4" />
            Open Google Maps
          </a>
        </div>
      </div>

      {item.icon === 'heart' ? (
        <div className="mt-2">
          <MandapIllustration />
        </div>
      ) : null}
    </motion.article>
  );
}
