import { useEffect, useState } from 'react';

/**
 * Keeps an element mounted long enough to animate it out.
 * `mounted` → render it; `visible` → apply the "shown" styles.
 * On open, `visible` flips one frame after mount so CSS transitions run.
 */
export function usePresence(open: boolean, exitMs: number) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(frame);
    }

    setVisible(false);
    const timeout = window.setTimeout(() => setMounted(false), exitMs);
    return () => window.clearTimeout(timeout);
  }, [open, exitMs]);

  return { mounted, visible };
}
