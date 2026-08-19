import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport is at/below the 'sm' breakpoint (640px), used to reduce
 * ambient-animation particle density (falling petals/flowers) on small/low-end devices.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)');
    setIsMobile(query.matches);

    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}
