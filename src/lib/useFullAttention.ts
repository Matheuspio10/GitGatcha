import { useLayoutEffect } from 'react';

let asking = 0;

/**
 * While mounted (and `active`), the page belongs to what is on it: everything
 * marked `hide-on-focus` (tab bar, checklist, notification toasts) goes away
 * and the page starts at its top. The rules are in globals.css.
 */
export function useFullAttention(active = true) {
  // Before paint, and before useFitHeight measures what is left of the page
  useLayoutEffect(() => {
    if (!active) return;
    asking++;
    document.body.dataset.focus = '1';
    window.scrollTo({ top: 0 });
    return () => {
      asking--;
      if (asking === 0) delete document.body.dataset.focus;
    };
  }, [active]);
}
