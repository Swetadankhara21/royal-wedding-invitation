import { motion } from 'framer-motion';
import { cn } from '@/utils/class-name';

type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({ label, title, subtitle, align = 'center', className }: SectionHeadingProps) {
  return (
    <motion.div
      className={cn('space-y-3', align === 'center' ? 'text-center' : 'text-left', className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8 }}
    >
      <p className="font-script text-3xl text-gold sm:text-4xl">{label}</p>
      <h2 className="font-display text-3xl font-semibold tracking-[0.2em] text-cream sm:text-5xl">{title}</h2>
      {subtitle ? <p className="mx-auto max-w-2xl text-sm leading-7 text-cream/75 sm:text-base">{subtitle}</p> : null}
      <div className={cn('mx-auto h-px w-28 ornamental-line', align === 'left' ? 'mx-0' : '')} />
    </motion.div>
  );
}
