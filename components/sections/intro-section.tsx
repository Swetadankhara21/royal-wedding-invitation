'use client';

import { motion } from 'framer-motion';
import { ArrowDown, CalendarDays, Heart, Sparkles, MapPin } from 'lucide-react';
import { AnimatedOm } from '@/components/shared/animated-om';
import { FallbackImage } from '@/components/shared/fallback-image';
import { PetalField } from '@/components/shared/petal-field';
import { SectionHeading } from '@/components/shared/section-heading';
import type { WeddingData } from '@/data/wedding';

type IntroSectionProps = {
  data: WeddingData;
  onNext: () => void;
};

export function IntroSection({ data, onNext }: IntroSectionProps) {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.2),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(123,17,19,0.35),_transparent_35%),linear-gradient(180deg,_#2c1210_0%,_#120908_55%,_#1f100e_100%)] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
      <PetalField count={12} />
      <div className="absolute inset-0 hero-grid opacity-15" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-gold/12 to-transparent" />
      <div className="absolute left-1/2 top-10 h-44 w-44 -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 sm:gap-8">
        <AnimatedOm />

        <SectionHeading
          label="With Divine Blessings"
          title={`${data.couple.brideName} & ${data.couple.groomName}`}
          subtitle={`${data.couple.brideFullName} · ${data.couple.groomFullName}`}
        />

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <motion.section
            className="glass-panel shadow-royal gold-border overflow-hidden rounded-[1.75rem] p-3 sm:rounded-[2rem] sm:p-4"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[22rem] overflow-hidden rounded-[1.35rem] sm:h-[30rem] sm:rounded-[1.6rem] lg:h-[34rem]">
              <FallbackImage
                sources={data.intro.ganeshaImage}
                alt="Lord Ganesha blessing the invitation"
                fitClassName="object-cover object-center"
                imageClassName="rounded-[1.35rem] sm:rounded-[1.6rem]"
                showTint={false}
                priority
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-[1.5rem] border border-white/15 bg-ink/70 p-4 shadow-royal backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                <div className="flex items-center justify-center gap-2 text-gold">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-[0.62rem] uppercase tracking-[0.35em] sm:text-xs">Shubh Aarambh</span>
                  <Sparkles className="h-4 w-4" />
                </div>
                <p className="mt-2 text-center font-display text-lg tracking-[0.22em] text-cream sm:text-xl">શ્રી ગણેશાય નમઃ</p>
                <p className="mt-2 text-center text-sm leading-7 text-cream/80 sm:text-base">{data.intro.shloka}</p>
              </div>
            </div>
          </motion.section>

          <motion.div
            className="space-y-4 sm:space-y-5"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="gold-border rounded-[1.75rem] border border-gold/25 bg-[linear-gradient(165deg,rgba(255,248,238,0.1),rgba(19,11,10,0.55))] p-5 shadow-royal sm:rounded-[2rem] sm:p-6">
              <p className="font-script text-3xl text-gold sm:text-4xl">Lagna Patrika</p>
              <h3 className="mt-2 font-display text-2xl tracking-[0.14em] text-cream sm:text-3xl">Shubh Vivah</h3>
              <p className="mt-4 text-sm leading-7 text-cream/75 sm:text-base">
                {data.family.name} cordially invites you to celebrate the wedding of their beloved daughter{' '}
                {data.couple.brideName} with {data.couple.groomName}, under the blessings of Ma Khodiyar and Ma
                Meldi.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-gold">
                    <CalendarDays className="h-4 w-4" />
                    <span className="text-[0.62rem] uppercase tracking-[0.28em] sm:text-xs">Wedding Date</span>
                  </div>
                  <p className="mt-3 text-sm text-cream">{data.couple.weddingDate}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-gold">
                    <MapPin className="h-4 w-4" />
                    <span className="text-[0.62rem] uppercase tracking-[0.28em] sm:text-xs">Venue</span>
                  </div>
                  <p className="mt-3 text-sm text-cream">{data.venue.city}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {data.blessings.map((blessing, index) => (
                <motion.article
                  key={blessing.title}
                  className="relative w-full overflow-hidden"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 + index * 0.08 }}
                >
                  <img
                    src={blessing.image[0]}
                    alt={blessing.title}
                    loading="eager"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent px-3 pb-4 pt-16">
                    <p className="text-[0.58rem] uppercase tracking-[0.3em] text-gold">
                      {index === 0 ? 'Blessing of Ma Khodiyar' : 'Blessing of Ma Meldi'}
                    </p>
                    <p className="mt-1 font-script text-3xl text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {blessing.title}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-gold/40 bg-gradient-to-r from-gold via-cream to-gold px-5 py-4 font-display text-[0.68rem] uppercase tracking-[0.28em] text-maroon shadow-glow transition-transform hover:scale-[1.01] sm:px-6 sm:text-sm sm:tracking-[0.35em]"
            >
              <Heart className="h-4 w-4 fill-current transition-transform group-hover:scale-110" />
              Continue to Couple
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
