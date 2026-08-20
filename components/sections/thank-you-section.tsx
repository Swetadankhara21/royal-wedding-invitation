'use client';

import type { Ref } from 'react';
import Confetti from 'react-confetti';
import { motion } from 'framer-motion';
import { Download, MessageCircle, Phone, Share2, Sparkles, Flame, FlameKindling, Loader2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { WeddingData } from '@/data/wedding';
import { PeacockMotif } from '@/components/shared/peacock-motif';
import { PrintableInvitation } from '@/components/shared/printable-invitation';
import { SectionHeading } from '@/components/shared/section-heading';
import { StepShell } from '@/components/sections/step-shell';
import { downloadInvitationPdf } from '@/utils/save-invitation';
import { telLink, whatsappLink } from '@/utils/links';
import { cn } from '@/utils/class-name';
import { useMounted } from '@/hooks/use-mounted';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

type ThankYouSectionProps = {
  data: WeddingData;
  isActive?: boolean;
  ref?: Ref<HTMLElement>;
};

export function ThankYouSection({ data, isActive = false, ref }: ThankYouSectionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [size, setSize] = useState({ width: 1200, height: 900 });
  const [savingInvitation, setSavingInvitation] = useState(false);
  const printCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const saveInvitation = async () => {
    if (savingInvitation) {
      return;
    }
    setSavingInvitation(true);
    try {
      const filenameBase = `${data.couple.brideName}-${data.couple.groomName}-invitation`
        .normalize('NFC')
        .replace(/\s+/g, '-');
      await downloadInvitationPdf(printCardRef, filenameBase);
    } finally {
      setSavingInvitation(false);
    }
  };

  const shareInvitation = async () => {
    const shareData = {
      title: data.brand.invitationTitle,
      text: `${data.couple.brideName} અને ${data.couple.groomName} તમને ${data.couple.weddingDate} ના રોજ ${data.venue.fullAddress} ખાતે આમંત્રણ આપે છે.`,
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
  };

  return (
    <StepShell ref={ref}>
      {mounted && isActive && !reducedMotion ? (
        <Confetti width={size.width} height={size.height} numberOfPieces={size.width < 768 ? 40 : 80} recycle={false} gravity={0.18} />
      ) : null}
      <motion.div
        className="pointer-events-none absolute left-6 top-10 h-16 w-16 rounded-full bg-gold/30 blur-2xl"
        animate={
          reducedMotion
            ? { opacity: isActive ? 0.5 : 0.18 }
            : isActive
              ? { scale: [1, 1.25, 1], opacity: [0.35, 0.7, 0.35] }
              : { opacity: 0.18 }
        }
        transition={reducedMotion ? { duration: 0 } : { duration: 2.8, repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute right-8 top-24 h-20 w-20 rounded-full bg-rose/30 blur-3xl"
        animate={
          reducedMotion
            ? { opacity: isActive ? 0.4 : 0.12 }
            : isActive
              ? { scale: [1, 1.18, 1], opacity: [0.25, 0.6, 0.25] }
              : { opacity: 0.12 }
        }
        transition={reducedMotion ? { duration: 0 } : { duration: 3.2, repeat: Infinity, delay: 0.2 }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gold/10 to-transparent" />
      <PeacockMotif flip className="pointer-events-none absolute left-2 top-2 hidden h-24 w-24 text-maroon opacity-80 sm:block md:h-28 md:w-28" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="આભાર"
          title="શાહી વિદાય"
          subtitle="હૃદયપૂર્વક આભાર સાથે, અમે તમને અમારી સુંદર શરૂઆતનો ભાગ બનવા આવકારીએ છીએ."
        />

        <div className="grid gap-6">
          <motion.div
            className="glass-panel gold-border rounded-[1.75rem] p-6 shadow-royal sm:rounded-[2rem] sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-3xl text-center">
              <div className="flex items-center justify-center gap-2">
                <Flame className="h-4 w-4 text-gold" />
                <span className="text-xs uppercase tracking-[0.02em] text-maroon">શાહી સમાપન</span>
                <FlameKindling className="h-4 w-4 text-gold" />
              </div>
              <p className="mt-4 font-script text-3xl text-maroon sm:text-4xl">
                તમારી હાજરી પ્રકાશ, હૂંફ અને આશીર્વાદ લાવે.
              </p>
              <p className="mt-4 text-sm leading-7 text-ink-light/80 sm:text-base">
                {data.couple.brideFullName} અને {data.couple.groomFullName} તમારા પ્રેમ અને આશીર્વાદને કૃતજ્ઞતાપૂર્વક આવકારે છે.
              </p>
              <p className="mt-3 text-sm leading-7 text-ink-light/65">
                સ્નેહપૂર્વક — {data.family.brideFather} અને {data.family.brideMother}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-ink-light/70">
                <Sparkles className="h-4 w-4 text-gold" />
                {data.couple.weddingDate}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-panel gold-border rounded-[1.75rem] p-5 shadow-royal sm:rounded-[2rem] sm:p-6"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-display text-xl tracking-[0.02em] text-maroon sm:text-2xl">{data.family.name} તમારું સ્વાગત કરે છે</p>
            <p className="mt-3 text-sm leading-7 text-ink-light/80">
              {data.couple.brideName} અને {data.couple.groomName} આ પ્રિય સફર સાથે શરૂ કરે છે ત્યારે તમારા પ્રેમ,
              હાજરી અને આશીર્વાદ માટે અમે અંતઃકરણપૂર્વક આભારી છીએ.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  id: 'save',
                  label: savingInvitation ? 'PDF બની રહ્યું છે...' : 'નિમંત્રણ સેવ કરો',
                  icon: savingInvitation ? Loader2 : Download,
                  spin: savingInvitation,
                  onClick: saveInvitation,
                },
                { id: 'share', label: 'નિમંત્રણ શેર કરો', icon: Share2, onClick: shareInvitation },
                { id: 'call', label: 'પરિવારને કૉલ કરો', icon: Phone, href: telLink(data.family.phoneNumber) },
                { id: 'whatsapp', label: 'વોટ્સએપ', icon: MessageCircle, href: whatsappLink(data.family.whatsappNumber, `${data.couple.brideName} અને ${data.couple.groomName} લગ્ન નિમંત્રણ`) },
              ].map((action) => {
                const Icon = action.icon;
                const baseClass =
                  'inline-flex items-center justify-center gap-2 rounded-2xl border border-maroon/15 bg-maroon/5 px-3 py-4 text-[0.62rem] font-medium uppercase tracking-[0.02em] text-ink-light transition hover:bg-maroon/10 sm:px-4 sm:text-xs';

                if ('href' in action && action.href) {
                  return (
                    <a key={action.id} href={action.href} target={action.id === 'call' ? undefined : '_blank'} rel="noreferrer" className={baseClass}>
                      <Icon className="h-4 w-4 text-gold" />
                      {action.label}
                    </a>
                  );
                }

                return (
                  <button key={action.id} type="button" onClick={action.onClick} disabled={action.id === 'save' && savingInvitation} className={baseClass}>
                    <Icon className={cn('h-4 w-4 text-gold', 'spin' in action && action.spin ? 'animate-spin' : '')} />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Off-screen source element for the downloadable PDF — never shown, only rasterized.
          Positioned off-screen rather than opacity:0/visibility:hidden/display:none, all of
          which would make html2canvas capture a blank frame instead of the real content. */}
      <div className="pointer-events-none fixed left-0 top-0 -z-50 -translate-x-[9999px]" aria-hidden="true">
        <PrintableInvitation data={data} ref={printCardRef} />
      </div>
    </StepShell>
  );
}
