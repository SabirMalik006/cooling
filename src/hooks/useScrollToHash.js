import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to `location.hash` after navigation so `/#services` style links land
 * beneath the sticky header on any page.
 */
export default function useScrollToHash(lenisRef, headerOffset = 88) {
  const { pathname, hash } = useLocation();
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    const changedRoute = previousPathnameRef.current !== pathname;
    previousPathnameRef.current = pathname;

    let frame = 0;
    let followupFrame = 0;

    if (!hash) {
      frame = window.requestAnimationFrame(() => {
        followupFrame = window.requestAnimationFrame(() => {
          if (lenisRef?.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
          } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }
        });
      });
      return () => {
        window.cancelAnimationFrame(frame);
        window.cancelAnimationFrame(followupFrame);
      };
    }

    let attempts = 0;

    const tryScroll = () => {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenisRef?.current) {
          lenisRef.current.scrollTo(target, { immediate: changedRoute });
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({
            top: Math.max(top, 0),
            behavior: changedRoute ? 'instant' : 'smooth',
          });
        }
        return;
      }
      attempts += 1;
      if (attempts < 30) frame = window.requestAnimationFrame(tryScroll);
    };

    frame = window.requestAnimationFrame(tryScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(followupFrame);
    };
  }, [pathname, hash, headerOffset, lenisRef]);
}
