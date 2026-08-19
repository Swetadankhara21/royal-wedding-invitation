'use client';

import type { Ref } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin, Navigation, Shirt, Sparkles, SunDim, Heart, PartyPopper } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import type { WeddingData } from '@/data/wedding';
import { SectionHeading } from '@/components/shared/section-heading';
import { StepShell } from '@/components/sections/step-shell';
import { FlowerRain } from '@/components/shared/flower-rain';
import { FallbackImage } from '@/components/shared/fallback-image';
import { mergeRefs } from '@/utils/merge-refs';

type TimelineSectionProps = {
  data: WeddingData;
  onNext: () => void;
  ref?: Ref<HTMLElement>;
};

const iconMap = {
  mandap: Sparkles,
  sun: SunDim,
  sparkles: PartyPopper,
  heart: Heart,
};

export function TimelineSection({ data, onNext, ref }: TimelineSectionProps) {
  // Gate the (fairly heavy, 18-particle) FlowerRain to only run while the section is in view.
  const [inViewRef, sectionInView] = useInView({ threshold: 0.1 });

  return (
    <StepShell ref={mergeRefs(ref, inViewRef)}>
      {sectionInView ? <FlowerRain count={18} /> : null}

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-7 sm:gap-8">
        <SectionHeading
          label="લગ્ન કાર્યક્રમો"
          title="શાહી પ્રસંગમાળા"
          subtitle="પ્રથમ પવિત્ર વિધિથી લઈને ભવ્ય લગ્નરાત્રિ સુધી, દરેક પ્રસંગ સુંદર રીતે ગોઠવાયેલો છે."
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
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-maroon/15 bg-maroon/5 px-6 py-3 text-sm uppercase tracking-[0.02em] text-maroon transition hover:bg-maroon/10"
        >
          આભાર
          <Sparkles className="h-4 w-4 text-gold" />
        </button>
      </div>
    </StepShell>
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
      <div className="overflow-hidden rounded-[1.75rem] border border-maroon/12 bg-[linear-gradient(180deg,_rgba(255,255,255,0.65),_rgba(241,245,236,0.4))] p-4 shadow-royal backdrop-blur-md sm:rounded-[2rem] sm:p-5">
        <div className="relative h-44 overflow-hidden rounded-[1.35rem] border border-gold/20 sm:h-56">
          <FallbackImage
            sources={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            fitClassName="object-cover"
          />
        </div>
        <div className="mt-4 rounded-[1.35rem] border border-gold/20 bg-[linear-gradient(135deg,_rgba(44,89,69,0.92),_rgba(20,48,42,0.96))] p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-[0.7rem] uppercase tracking-[0.02em] text-gold">
              પ્રસંગ {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.02em] text-cream/55">{item.date}</span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
            <div className="space-y-4">
              <h3 className="font-display text-2xl tracking-[0.02em] text-cream sm:text-4xl">{item.name}</h3>
              <p className="max-w-2xl text-sm leading-7 text-cream/75">{item.description}</p>
            </div>

            <div className="rounded-[1.35rem] border border-gold/20 bg-gold/10 px-4 py-3 text-right backdrop-blur-md">
              <p className="text-[0.62rem] uppercase tracking-[0.02em] text-gold/80">શાહી અધ્યાય</p>
              <p className="mt-1 font-display text-lg tracking-[0.02em] text-cream">{item.venueCity}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
              <div className="flex items-center gap-2 text-gold">
                <CalendarDays className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.02em]">તારીખ અને સમય</span>
              </div>
              <p className="mt-3 text-sm text-cream/85">{item.date}</p>
              <p className="text-sm text-cream/70">{item.time}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
              <div className="flex items-center gap-2 text-gold">
                <MapPin className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.02em]">સ્થળ</span>
              </div>
              <p className="mt-3 text-sm text-cream/85">{item.venueName}</p>
              <p className="text-sm text-cream/70">{item.venueCity}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
            <div className="flex items-center gap-2 text-gold">
              <Shirt className="h-4 w-4" />
              <span className="text-xs uppercase tracking-[0.02em]">વસ્ત્ર સંહિતા</span>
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
            ગૂગલ મેપ્સ ખોલો
          </a>
        </div>
      </div>
    </motion.article>
  );
}
