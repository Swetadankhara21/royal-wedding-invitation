import type { ReactNode } from 'react';
import { cn } from '@/utils/class-name';

type StepShellProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

export function StepShell({ id, className, children }: StepShellProps) {
  return (
    <section id={id} className={cn('scroll-snap-section relative min-h-screen overflow-hidden', className)}>
      {children}
    </section>
  );
}
