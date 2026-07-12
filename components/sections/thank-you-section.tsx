'use client';

import Confetti from 'react-confetti';
import { motion } from 'framer-motion';
import { Download, MessageCircle, Phone, Share2, Sparkles, Flame, FlameKindling } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { WeddingData } from '@/data/wedding';
import { FallbackImage } from '@/components/shared/fallback-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { downloadInvitationSvg } from '@/utils/save-invitation';
import { telLink, whatsappLink } from '@/utils/links';
import { useMounted } from '@/hooks/use-mounted';

type ThankYouSectionProps = {
  data: WeddingData;
  isActive?: boolean;
};

export function ThankYouSection({ data, isActive = false }: ThankYouSectionProps) {
  const mounted = useMounted();
  const [size, setSize] = useState({ width: 1200, height: 900 });

  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const saveInvitation = () => downloadInvitationSvg(data);

  const shareInvitation = async () => {
    const shareData = {
      title: data.brand.invitationTitle,
      text: `${data.couple.brideName} & ${data.couple.groomName} invite you to ${data.couple.weddingDate} at ${data.venue.fullAddress}.`,
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
  };

  return (
    <div className="relative min-h-[100svh] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      {mounted && isActive ? (
        <Confetti width={size.width} height={size.height} numberOfPieces={size.width < 768 ? 40 : 80} recycle={false} gravity={0.18} />
      ) : null}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent_26%),linear-gradient(180deg,_rgba(123,17,19,0.94),_rgba(19,11,10,1))]" />
      <div className="absolute inset-0 royal-pattern opacity-25" />
      <motion.div
        className="pointer-events-none absolute left-6 top-10 h-16 w-16 rounded-full bg-gold/30 blur-2xl"
        animate={isActive ? { scale: [1, 1.25, 1], opacity: [0.35, 0.7, 0.35] } : { opacity: 0.18 }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute right-8 top-24 h-20 w-20 rounded-full bg-cream/25 blur-3xl"
        animate={isActive ? { scale: [1, 1.18, 1], opacity: [0.25, 0.6, 0.25] } : { opacity: 0.12 }}
        transition={{ duration: 3.2, repeat: Infinity, delay: 0.2 }}
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gold/10 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="Thank You"
          title="A Royal Farewell"
          subtitle="With heartfelt gratitude, we welcome you to be part of our beautiful beginning."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            className="glass-panel gold-border overflow-hidden rounded-[1.75rem] shadow-royal sm:rounded-[2rem]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[24rem] sm:h-[30rem]">
              <FallbackImage
                sources={data.gallery.family}
                alt="Royal family portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                fitClassName="object-contain"
                imageClassName="bg-[#120b0a]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                <p className="font-script text-5xl text-gold">Thank You</p>
                <p className="mt-3 text-sm uppercase tracking-[0.35em] text-cream/80">Your Presence Is Our Greatest Gift</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-panel gold-border rounded-[1.75rem] p-5 shadow-royal sm:rounded-[2rem] sm:p-6">
              <p className="font-display text-xl tracking-[0.16em] text-cream sm:text-2xl">{data.family.name} Welcomes You</p>
              <p className="mt-3 text-sm leading-7 text-cream/75">
                We are deeply grateful for your love, presence, and blessings as we begin this cherished journey
                together.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: 'Save Invitation', icon: Download, onClick: saveInvitation },
                  { label: 'Share Invitation', icon: Share2, onClick: shareInvitation },
                  { label: 'Call Family', icon: Phone, href: telLink(data.family.phoneNumber) },
                  { label: 'WhatsApp', icon: MessageCircle, href: whatsappLink(data.family.whatsappNumber, `${data.couple.brideName} & ${data.couple.groomName} wedding invitation`) },
                ].map((action) => {
                  const Icon = action.icon;
                    const baseClass =
                    'inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-cream transition hover:bg-white/10 sm:px-4 sm:text-xs sm:tracking-[0.22em]';

                  if ('href' in action && action.href) {
                    return (
                      <a key={action.label} href={action.href} target={action.label === 'Call Family' ? undefined : '_blank'} rel="noreferrer" className={baseClass}>
                        <Icon className="h-4 w-4 text-gold" />
                        {action.label}
                      </a>
                    );
                  }

                  return (
                    <button key={action.label} type="button" onClick={action.onClick} className={baseClass}>
                      <Icon className="h-4 w-4 text-gold" />
                      {action.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-panel rounded-[1.75rem] p-5 text-center shadow-royal sm:rounded-[2rem] sm:p-6">
              <div className="flex items-center justify-center gap-2 text-gold">
                <Flame className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.3em]">Royal Closing</span>
                <FlameKindling className="h-4 w-4" />
              </div>
              <p className="mt-4 font-script text-3xl text-gold sm:text-4xl">May your presence bring light, warmth, and blessings.</p>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-cream/70">
                <Sparkles className="h-4 w-4 text-gold" />
                {data.couple.weddingDate}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
