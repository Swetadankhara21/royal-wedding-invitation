import { useEffect, useState } from 'react';

export type MousePosition = {
  x: number;
  y: number;
  active: boolean;
};

const defaultPosition: MousePosition = {
  x: 0,
  y: 0,
  active: false,
};

export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition>(defaultPosition);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
        active: true,
      });
    };

    const onLeave = () => setPosition((current) => ({ ...current, active: false }));

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return position;
}
