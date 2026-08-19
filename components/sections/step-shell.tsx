import type { ReactNode, Ref } from 'react';
import { cn } from '@/utils/class-name';

type StepShellProps = {
  id?: string;
  className?: string;
  /** Renders the shared royal-pattern texture over the base gradient. Defaults to on. */
  pattern?: boolean;
  /** 'default' matches most sections; 'compact' is a shorter top/bottom padding (used by the hero/intro). */
  paddingY?: 'default' | 'compact';
  children: ReactNode;
  ref?: Ref<HTMLElement>;
};

const paddingYClasses = {
  default: 'py-12 sm:py-16',
  compact: 'py-6 sm:py-8',
} as const;

/**
 * Shared wrapper for every scroll-snap section: owns the section's min-height,
 * padding scale, overflow clipping, and the base "royal" background gradient
 * (see .bg-royal-surface / .royal-pattern in globals.css). Sections render their
 * own extra decoration (blur blobs, content) as children on top of this base.
 */
export function StepShell({ id, className, pattern = true, paddingY = 'default', children, ref }: StepShellProps) {
  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        'scroll-snap-section relative min-h-[100svh] overflow-hidden px-4 sm:px-6 lg:px-10',
        paddingYClasses[paddingY],
        className,
      )}
    >
      <div className="bg-royal-surface pointer-events-none absolute inset-0" />
      {pattern ? <div className="royal-pattern pointer-events-none absolute inset-0 opacity-20" /> : null}
      {children}
    </section>
  );
}
