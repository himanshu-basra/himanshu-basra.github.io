import { useEffect, useRef, useState } from 'react';

const READOUT_OFFSET = 10;

function canTrackPointer() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * CAD-style crosshair with an X/Y readout that follows the mouse across its
 * parent element. Render it as a child of a `relative overflow-hidden group`
 * container, before the content, so the content paints over the lines.
 * Skipped on touch devices and when the user prefers reduced motion.
 */
export function CursorCrosshair() {
  const [enabled] = useState(canTrackPointer);
  const rootRef = useRef<HTMLDivElement>(null);
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = rootRef.current?.parentElement;
    if (!enabled || !container) return;

    let frame = 0;
    let lastEvent: MouseEvent | null = null;

    const draw = () => {
      frame = 0;
      const event = lastEvent;
      const hLine = hLineRef.current;
      const vLine = vLineRef.current;
      const readout = readoutRef.current;
      if (!event || !hLine || !vLine || !readout) return;

      const rect = container.getBoundingClientRect();
      const x = Math.round(event.clientX - rect.left);
      const y = Math.round(event.clientY - rect.top);

      hLine.style.transform = `translateY(${y}px)`;
      vLine.style.transform = `translateX(${x}px)`;

      readout.textContent = `X ${String(x).padStart(4, '0')}  Y ${String(y).padStart(4, '0')}`;
      // Flip the readout to the other side of the cursor near the right/bottom edges.
      const flipX = x + READOUT_OFFSET + readout.offsetWidth > rect.width;
      const flipY = y + READOUT_OFFSET + readout.offsetHeight > rect.height;
      const left = flipX ? x - READOUT_OFFSET - readout.offsetWidth : x + READOUT_OFFSET;
      const top = flipY ? y - READOUT_OFFSET - readout.offsetHeight : y + READOUT_OFFSET;
      readout.style.transform = `translate(${left}px, ${top}px)`;
    };

    const onMove = (event: MouseEvent) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    container.addEventListener('mousemove', onMove);
    return () => {
      container.removeEventListener('mousemove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
    >
      <div
        ref={hLineRef}
        className="absolute inset-x-0 top-0 h-px bg-[var(--t-canvas-accent)] opacity-40 will-change-transform"
      />
      <div
        ref={vLineRef}
        className="absolute inset-y-0 left-0 w-px bg-[var(--t-canvas-accent)] opacity-40 will-change-transform"
      />
      <div
        ref={readoutRef}
        className="absolute left-0 top-0 whitespace-pre px-1.5 py-1 font-mono text-[11px] text-[var(--t-canvas-accent)] will-change-transform"
      />
    </div>
  );
}
