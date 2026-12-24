import { useLayoutEffect, useRef, useState } from 'react';

/** The most `stage` may shrink before it stops being readable. */
const SMALLEST = 0.5;

/**
 * How much to shrink a stage of `stageHeight` px so that all of `root` (what
 * comes before and after the stage included) fits the window without scrolling.
 */
export function useFitHeight<R extends HTMLElement, S extends HTMLElement>(stageHeight: number, key: unknown) {
  const rootRef = useRef<R>(null);
  const stageRef = useRef<S>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const fit = () => {
      const root = rootRef.current;
      const stage = stageRef.current;
      if (!root || !stage) return;
      const above = root.getBoundingClientRect().top + window.scrollY;
      // The stage's own height is taken out, so its scale never feeds back into itself
      const others = above + root.offsetHeight - stage.offsetHeight;
      const next = Math.max(SMALLEST, Math.min(1, (window.innerHeight - others) / stageHeight));
      setScale(prev => (Math.abs(prev - next) < 0.005 ? prev : next));
    };
    fit();
    const watch = new ResizeObserver(fit);
    if (rootRef.current) watch.observe(rootRef.current);
    window.addEventListener('resize', fit);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [stageHeight, key]);

  return { rootRef, stageRef, scale };
}
