import { useEffect, useState } from 'react';

export function useCountdown(targetIso: string) {
  const getDiff = () => {
    const target = new Date(targetIso).getTime();
    const now = Date.now();
    const diff = Math.max(target - now, 0);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const [countdown, setCountdown] = useState(getDiff);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getDiff()), 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  return countdown;
}
