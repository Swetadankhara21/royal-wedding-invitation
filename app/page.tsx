'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Flower2, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LoadingScreen } from '@/components/shared/loading-screen';
import { MusicPlayer } from '@/components/shared/music-player';
import { IntroSection } from '@/components/sections/intro-section';
import { BlessingsSection } from '@/components/sections/blessings-section';
import { CoupleSection } from '@/components/sections/couple-section';
import { TimelineSection } from '@/components/sections/timeline-section';
import { ThankYouSection } from '@/components/sections/thank-you-section';
import { weddingData } from '@/data/wedding';
import { useMousePosition } from '@/hooks/use-mouse-position';
import { cn } from '@/utils/class-name';

const steps = [
  { id: 'step-1', title: 'સ્વાગત' },
  { id: 'step-2', title: 'આશીર્વાદ' },
  { id: 'step-3', title: 'યુગલ' },
  { id: 'step-4', title: 'કાર્યક્રમો' },
  { id: 'step-5', title: 'આભાર' },
] as const;

// Blessings reuses the intro devotional track — there's no dedicated 5th audio asset.
const sectionIds = ['intro', 'intro', 'couple', 'timeline', 'thanks'] as const;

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

  const setSectionRef = (index: number) => (node: HTMLElement | null) => {
    sectionRefs.current[index] = node;
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-cream text-ink-light">
      <div
        className={cn('cursor-glow hidden transition-opacity duration-300 lg:block', mouse.active ? 'opacity-100' : 'opacity-0')}
        style={{ left: mouse.x, top: mouse.y }}
      />

      {!loading ? (
        <div className="pointer-events-none fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          {steps.map((step, index) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setStep(index)}
              className={cn(
                'pointer-events-auto group flex items-center gap-3 rounded-full border px-3 py-2 text-left text-xs uppercase tracking-[0.02em] transition-all',
                activeStep === index ? 'border-gold/50 bg-gold/15 text-maroon' : 'border-maroon/15 bg-white/60 text-ink-light/55 hover:text-ink-light',
              )}
            >
              <span className={cn('h-2.5 w-2.5 rounded-full transition', activeStep === index ? 'bg-gold shadow-glow' : 'bg-maroon/25')} />
              <span>{step.title}</span>
            </button>
          ))}
        </div>
      ) : null}

      {!loading ? (
        <div className="pointer-events-none fixed right-4 top-4 z-40 hidden items-center gap-3 rounded-full border border-gold/30 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.02em] text-maroon backdrop-blur-md sm:flex">
          <Sparkles className="h-4 w-4 text-gold" />
          શ્વેતા + જીગર
        </div>
      ) : null}

      {!loading ? (
        <motion.div
          className="pointer-events-none fixed bottom-28 left-6 z-30 text-gold/70"
          animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <Flower2 className="h-10 w-10" />
        </motion.div>
      ) : null}

      <AnimatePresence mode="wait">{loading ? <LoadingScreen key="loading" onEnter={enterInvitation} /> : null}</AnimatePresence>

      {!loading ? (
        <div className="scroll-snap-container relative">
          <IntroSection ref={setSectionRef(0)} data={weddingData} onNext={() => setStep(1)} />
          <BlessingsSection ref={setSectionRef(1)} data={weddingData} onNext={() => setStep(2)} />
          <CoupleSection ref={setSectionRef(2)} data={weddingData} onNext={() => setStep(3)} />
          <TimelineSection ref={setSectionRef(3)} data={weddingData} onNext={() => setStep(4)} />
          <ThankYouSection ref={setSectionRef(4)} data={weddingData} isActive={activeStep === 4} />
        </div>
      ) : null}

      {!loading ? (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          <div className="glass-panel shadow-royal flex gap-2 overflow-x-auto rounded-3xl border border-gold/20 p-2 backdrop-blur-xl">
            {steps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setStep(index)}
                className={cn(
                  'flex min-h-14 shrink-0 flex-col items-center justify-center rounded-2xl px-4 py-2 text-center text-[0.62rem] uppercase tracking-[0.02em] transition',
                  activeStep === index ? 'bg-gold text-maroon' : 'bg-maroon/5 text-ink-light/65',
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
          activeSectionLabel={steps[activeStep]?.title ?? 'આશીર્વાદ'}
          autoStartToken={musicToken}
        />
      ) : null}
    </main>
  );
}
