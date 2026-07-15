'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Flower2, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LoadingScreen } from '@/components/shared/loading-screen';
import { MusicPlayer } from '@/components/shared/music-player';
import { IntroSection } from '@/components/sections/intro-section';
import { CoupleSection } from '@/components/sections/couple-section';
import { TimelineSection } from '@/components/sections/timeline-section';
import { ThankYouSection } from '@/components/sections/thank-you-section';
import { weddingData } from '@/data/wedding';
import { useMousePosition } from '@/hooks/use-mouse-position';
import { cn } from '@/utils/class-name';

const steps = [
  { id: 'step-1', title: 'Welcome' },
  { id: 'step-2', title: 'Couple' },
  { id: 'step-3', title: 'Functions' },
  { id: 'step-4', title: 'Thanks' },
] as const;

const sectionIds = ['intro', 'couple', 'timeline', 'thanks'] as const;

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [musicToken, setMusicToken] = useState(0);
  const mouse = useMousePosition();
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  useEffect(() => {
    if (!loading) {
      sectionRefs.current[0]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [loading]);

  useEffect(() => {
    if (loading) {
      return;
    }

    const elements = sectionRefs.current.filter((node): node is HTMLElement => Boolean(node));
    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.45)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topEntry = visibleEntries[0];
        if (!topEntry) {
          return;
        }

        const index = elements.indexOf(topEntry.target as HTMLElement);
        if (index >= 0) {
          setActiveStep(index);
        }
      },
      { threshold: [0.45, 0.6, 0.75] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [loading]);

  const enterInvitation = () => {
    window.localStorage.setItem('royal-wedding-music-enabled', 'true');
    setMusicToken((value) => value + 1);
    setLoading(false);
  };

  const setStep = (nextStep: number) => {
    const clamped = Math.max(0, Math.min(nextStep, steps.length - 1));
    setActiveStep(clamped);
    sectionRefs.current[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const sectionNodes = [
    <IntroSection key="intro" data={weddingData} onNext={() => setStep(1)} />,
    <CoupleSection key="couple" data={weddingData} onNext={() => setStep(2)} />,
    <TimelineSection key="timeline" data={weddingData} onNext={() => setStep(3)} />,
    <ThankYouSection key="thanks" data={weddingData} isActive={activeStep === 3} />,
  ];

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-ink text-cream">
      <div
        className={cn('cursor-glow hidden transition-opacity duration-300 lg:block', mouse.active ? 'opacity-100' : 'opacity-0')}
        style={{ left: mouse.x, top: mouse.y }}
      />

      <div className="pointer-events-none fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {steps.map((step, index) => (
          <button
            key={step.id}
            type="button"
            onClick={() => setStep(index)}
            className={cn(
              'pointer-events-auto group flex items-center gap-3 rounded-full border px-3 py-2 text-left text-xs uppercase tracking-[0.3em] transition-all',
              activeStep === index ? 'border-gold/50 bg-gold/15 text-gold' : 'border-white/10 bg-white/5 text-cream/60 hover:text-cream',
            )}
          >
            <span className={cn('h-2.5 w-2.5 rounded-full transition', activeStep === index ? 'bg-gold shadow-glow' : 'bg-cream/30')} />
            <span>{step.title}</span>
          </button>
        ))}
      </div>

      <div className="pointer-events-none fixed right-4 top-4 z-40 hidden items-center gap-3 rounded-full border border-gold/20 bg-ink/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cream/80 backdrop-blur-md sm:flex">
        <Sparkles className="h-4 w-4 text-gold" />
        Shweta + Jigar
      </div>

      <motion.div
        className="pointer-events-none fixed bottom-28 left-6 z-30 text-gold/70"
        animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Flower2 className="h-10 w-10" />
      </motion.div>

      <AnimatePresence mode="wait">{loading ? <LoadingScreen key="loading" onEnter={enterInvitation} /> : null}</AnimatePresence>

      {!loading ? (
        <div className="scroll-snap-container relative">
          <div
            ref={(el) => {
              sectionRefs.current[0] = el;
            }}
            className="scroll-snap-section"
          >
            {sectionNodes[0]}
          </div>
          <div
            ref={(el) => {
              sectionRefs.current[1] = el;
            }}
            className="scroll-snap-section"
          >
            {sectionNodes[1]}
          </div>
          <div
            ref={(el) => {
              sectionRefs.current[2] = el;
            }}
            className="scroll-snap-section"
          >
            {sectionNodes[2]}
          </div>
          <div
            ref={(el) => {
              sectionRefs.current[3] = el;
            }}
            className="scroll-snap-section"
          >
            {sectionNodes[3]}
          </div>
        </div>
      ) : null}

      {!loading ? (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          <div className="glass-panel shadow-royal grid grid-cols-4 gap-2 rounded-3xl border border-gold/20 p-2 backdrop-blur-xl">
            {steps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setStep(index)}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center rounded-2xl px-2 py-2 text-center text-[0.62rem] uppercase tracking-[0.22em] transition',
                  activeStep === index ? 'bg-gold text-maroon' : 'bg-white/5 text-cream/70',
                )}
              >
                <span className={cn('mb-1 h-2 w-2 rounded-full', activeStep === index ? 'bg-maroon' : 'bg-gold/60')} />
                <span>{step.title}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {!loading ? (
        <MusicPlayer
          tracks={weddingData.music.tracks}
          activeTrackId={sectionIds[activeStep]}
          activeSectionLabel={steps[activeStep]?.title ?? 'Blessings'}
          autoStartToken={musicToken}
        />
      ) : null}
    </main>
  );
}
