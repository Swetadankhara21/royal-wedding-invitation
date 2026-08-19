import { motion } from 'framer-motion';
import { cn } from '@/utils/class-name';
import { FloralCorner } from '@/components/shared/floral-corner';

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
      <p className="font-script text-3xl text-maroon sm:text-4xl">{label}</p>
      <h2 className="font-display text-3xl font-semibold tracking-[0.02em] text-maroon sm:text-4xl md:text-5xl">
        <span aria-hidden="true" className="mr-2 align-middle text-xl text-gold/70 sm:text-2xl">
          ॥
        </span>
        {title}
        <span aria-hidden="true" className="ml-2 align-middle text-xl text-gold/70 sm:text-2xl">
          ॥
        </span>
      </h2>
      {subtitle ? <p className="mx-auto max-w-2xl text-sm leading-7 text-ink-light/75 sm:text-base">{subtitle}</p> : null}
      <div className={cn('flex items-center justify-center gap-3', align === 'left' ? 'justify-start' : '')}>
        <FloralCorner className="h-6 w-6 rotate-180 sm:h-7 sm:w-7" />
        <div className="h-px w-20 ornamental-line sm:w-28" />
        <FloralCorner className="h-6 w-6 -scale-x-100 sm:h-7 sm:w-7" />
      </div>
    </motion.div>
  );
}
