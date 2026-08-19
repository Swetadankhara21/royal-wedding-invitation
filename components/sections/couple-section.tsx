'use client';

import type { Ref } from 'react';
import { motion } from 'framer-motion';
import { Heart, CalendarDays, Sparkles } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { FallbackImage } from '@/components/shared/fallback-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { StepShell } from '@/components/sections/step-shell';
import { useCountdown } from '@/hooks/use-countdown';
import type { WeddingData } from '@/data/wedding';
import { cn } from '@/utils/class-name';

type CoupleSectionProps = {
  data: WeddingData;
  onNext: () => void;
  ref?: Ref<HTMLElement>;
};

export function CoupleSection({ data, onNext, ref }: CoupleSectionProps) {
  const countdown = useCountdown(data.couple.weddingDateISO);

  return (
    <StepShell ref={ref}>
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-maroon/25 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="વર અને કન્યા"
          title={`${data.couple.brideName} ✦ ${data.couple.groomName}`}
          subtitle="પવિત્ર આશીર્વાદ સાથે, બે પરિવારો પ્રેમ, ભક્તિ અને શાશ્વત વચનથી એક થાય છે."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            className="gold-border overflow-hidden rounded-[2rem] border border-gold/25 bg-white/50 p-3 shadow-royal sm:p-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <Swiper modules={[Autoplay, EffectFade]} effect="fade" autoplay={{ delay: 3500, disableOnInteraction: false }} className="rounded-[1.35rem] sm:rounded-[1.5rem]">
              {data.gallery.couple.map((src, index) => (
                <SwiperSlide key={src}>
                  <div className="relative h-[24rem] overflow-hidden rounded-[1.35rem] sm:h-[30rem] sm:rounded-[1.5rem]">
                    <FallbackImage
                      sources={[src]}
                      alt={`યુગલની તસવીર ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      fitClassName="object-cover object-[center_20%]"
                      imageClassName="bg-ink"
                      showTint={false}
                      priority
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                      <p className="font-script text-3xl text-gold sm:text-4xl">
                        {data.couple.brideName} & {data.couple.groomName}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <div className="space-y-5">
            <motion.div
              className="rounded-[1.75rem] border border-gold/25 bg-[linear-gradient(160deg,rgba(255,255,255,0.72),rgba(241,245,236,0.5))] p-5 shadow-royal sm:rounded-[2rem] sm:p-7"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center gap-3">
                <Heart className="h-4 w-4 fill-current text-gold" />
                <span className="text-[0.65rem] uppercase tracking-[0.02em] text-maroon">પવિત્ર મિલન</span>
                <Heart className="h-4 w-4 fill-current text-gold" />
              </div>

              <div className="mt-6 space-y-6 text-center">
                <div>
                  <p className="font-script text-4xl text-maroon md:text-5xl">{data.couple.brideName}</p>
                  <h3 className="mt-2 font-display text-lg tracking-[0.02em] text-ink-light sm:text-xl">
                    {data.couple.brideFullName}
                  </h3>
                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.02em] text-maroon/70">ની લાડકી દીકરી</p>
                  <p className="mt-2 text-sm leading-7 text-ink-light/85 sm:text-base">
                    {data.family.brideFather}
                    <br />
                    &amp; {data.family.brideMother}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/70" />
                  <span className="font-script text-3xl text-maroon">સાથે</span>
                  <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/70" />
                </div>

                <div>
                  <p className="font-script text-4xl text-maroon md:text-5xl">{data.couple.groomName}</p>
                  <h3 className="mt-2 font-display text-lg tracking-[0.02em] text-ink-light sm:text-xl">
                    {data.couple.groomFullName}
                  </h3>
                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.02em] text-maroon/70">નો લાડકો દીકરો</p>
                  <p className="mt-2 text-sm leading-7 text-ink-light/85 sm:text-base">
                    {data.family.groomFather}
                    <br />
                    &amp; {data.family.groomMother}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm text-ink-light/80">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2">
                  <CalendarDays className="h-4 w-4 text-gold" />
                  {data.couple.weddingDate}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-maroon/15 bg-maroon/5 px-4 py-2">
                  <Sparkles className="h-4 w-4 text-gold" />
                  {data.venue.name}, {data.venue.city}
                </span>
              </div>
            </motion.div>

            <motion.div
              className="rounded-[1.75rem] border border-maroon/15 bg-white/55 p-5 shadow-royal sm:rounded-[2rem] sm:p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="text-center font-script text-4xl text-maroon">ઉલટી ગણતરી</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                {[
                  ['દિવસ', countdown.days],
                  ['કલાક', countdown.hours],
                  ['મિનિટ', countdown.minutes],
                  ['સેકન્ડ', countdown.seconds],
                ].map(([label, value]) => (
                  <div key={String(label)} className="rounded-2xl border border-gold/25 bg-white/60 px-3 py-4">
                    <div className="font-display text-2xl text-ink-light sm:text-3xl">{String(value).padStart(2, '0')}</div>
                    <div className="mt-1 text-[0.65rem] uppercase tracking-[0.02em] text-maroon/70">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <button
              type="button"
              onClick={onNext}
              className={cn(
                'inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 bg-gradient-to-r from-maroon via-rose/60 to-maroon px-6 py-4 font-display text-sm uppercase tracking-[0.02em] text-cream shadow-royal transition hover:brightness-110',
              )}
            >
              લગ્ન કાર્યક્રમો તરફ આગળ વધો
            </button>
          </div>
        </div>
      </div>
    </StepShell>
  );
}
