'use client';

import type { Ref } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CalendarDays, Heart, Sparkles, MapPin } from 'lucide-react';
import { AnimatedOm } from '@/components/shared/animated-om';
import { FallbackImage } from '@/components/shared/fallback-image';
import { FloralCorner } from '@/components/shared/floral-corner';
import { PetalField } from '@/components/shared/petal-field';
import { PeacockMotif } from '@/components/shared/peacock-motif';
import { SectionHeading } from '@/components/shared/section-heading';
import { StepShell } from '@/components/sections/step-shell';
import type { WeddingData } from '@/data/wedding';

type IntroSectionProps = {
  data: WeddingData;
  onNext: () => void;
  ref?: Ref<HTMLElement>;
};

export function IntroSection({ data, onNext, ref }: IntroSectionProps) {
  return (
    <StepShell ref={ref} paddingY="compact" pattern={false}>
      <PetalField count={12} />
      <div className="absolute inset-0 hero-grid opacity-15" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-gold/12 to-transparent" />
      <div className="absolute left-1/2 top-10 h-44 w-44 -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]" />
      <PeacockMotif className="pointer-events-none absolute left-2 top-2 hidden h-24 w-24 text-maroon opacity-80 sm:block md:h-28 md:w-28" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 sm:gap-8">
        <AnimatedOm />

        <SectionHeading
          label="દિવ્ય આશીર્વાદ સાથે"
          title={`${data.couple.brideName} અને ${data.couple.groomName}`}
          subtitle={`${data.couple.brideFullName} · ${data.couple.groomFullName}`}
        />

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <motion.section
            className="glass-panel shadow-royal gold-border overflow-hidden rounded-[1.75rem] p-3 sm:rounded-[2rem] sm:p-4"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[22rem] overflow-hidden rounded-[1.35rem] sm:h-[30rem] sm:rounded-[1.6rem] lg:h-[34rem]">
              <FallbackImage
                sources={data.intro.ganeshaImage}
                alt="નિમંત્રણને આશીર્વાદ આપતા ભગવાન ગણેશ"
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
                  <span className="text-[0.62rem] uppercase tracking-[0.02em] sm:text-xs">શુભ આરંભ</span>
                  <Sparkles className="h-4 w-4" />
                </div>
                <p className="mt-2 text-center font-display text-lg tracking-[0.02em] text-cream sm:text-xl">શ્રી ગણેશાય નમઃ</p>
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
            <div className="gold-border relative overflow-hidden rounded-[1.75rem] border border-gold/25 bg-[linear-gradient(165deg,rgba(255,255,255,0.7),rgba(241,245,236,0.5))] p-5 shadow-royal sm:rounded-[2rem] sm:p-6">
              <FloralCorner className="pointer-events-none absolute -left-1 -top-1 h-14 w-14 opacity-70 sm:h-16 sm:w-16" />
              <FloralCorner className="pointer-events-none absolute -right-1 -top-1 h-14 w-14 -scale-x-100 opacity-70 sm:h-16 sm:w-16" />
              <p className="font-script text-3xl text-maroon sm:text-4xl">લગ્ન પત્રિકા</p>
              <h3 className="mt-2 font-display text-2xl tracking-[0.02em] text-maroon sm:text-3xl">શુભ વિવાહ</h3>
              <p className="mt-4 text-sm leading-7 text-ink-light/80 sm:text-base">
                સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવીની અસીમ કૃપાથી, {data.family.hometown} નિવાસી
                (હાલ {data.venue.city}) {data.family.name} ના લાડકવાયી પુત્રી {data.couple.brideName} ના શુભ
                લગ્ન {data.couple.groomName} સાથે નિર્ધાર્યા છે. તો આ શુભ પ્રસંગે નવદંપતીને શુભાશિષ
                તથા શુભેચ્છા પાઠવવા આપશ્રીને પધારવા અમારું ભાવભર્યું આમંત્રણ છે.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-maroon/15 bg-maroon/5 p-4">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-gold" />
                    <span className="text-[0.62rem] uppercase tracking-[0.02em] text-maroon sm:text-xs">લગ્નની તારીખ</span>
                  </div>
                  <p className="mt-3 text-sm text-ink-light">{data.couple.weddingDate}</p>
                </div>
                <div className="rounded-2xl border border-maroon/15 bg-maroon/5 p-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gold" />
                    <span className="text-[0.62rem] uppercase tracking-[0.02em] text-maroon sm:text-xs">સ્થળ</span>
                  </div>
                  <p className="mt-3 text-sm text-ink-light">{data.venue.city}</p>
                </div>
              </div>

              <div className="mt-5 border-t border-maroon/15 pt-4">
                <p className="text-[0.62rem] uppercase tracking-[0.02em] text-maroon">આશીર્વાદ સહ</p>
                <p className="mt-1 text-sm leading-7 text-ink-light">{data.family.brideFather}</p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {data.family.elders.map((elder) => (
                    <div
                      key={elder}
                      className="flex items-center gap-2 rounded-full border border-gold/25 bg-white/45 px-3 py-1.5"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <p className="text-[0.78rem] leading-5 text-ink-light/85">{elder}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-7 text-ink-light/75">તથા સમસ્ત {data.family.name}</p>
              </div>

              <div className="mt-4 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.02em] text-maroon/70 sm:text-[0.62rem]">
                <span>દર્શનાભિલાષી</span>
                <span>આવકારવા આતુર</span>
              </div>
              <p className="mt-3 text-center font-script text-2xl text-maroon">જય શ્રી કૃષ્ણ</p>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-gold/40 bg-gradient-to-r from-gold via-cream to-gold px-5 py-4 font-display text-[0.68rem] uppercase tracking-[0.02em] text-maroon shadow-glow transition-transform hover:scale-[1.01] sm:px-6 sm:text-sm"
            >
              <Heart className="h-4 w-4 fill-current transition-transform group-hover:scale-110" />
              આશીર્વાદ તરફ આગળ વધો
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </StepShell>
  );
}
