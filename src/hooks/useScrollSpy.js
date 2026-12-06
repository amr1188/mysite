import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently under the sticky header.
 * `ids` should be a stable module-level array.
 */
export function useScrollSpy(ids, offset = 140) {
  const [active, setActive] = useState('');

  useEffect(() => {
    let ticking = false;

    const update = () => {
      let current = '';
      ids.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop - offset <= window.scrollY) {
          current = id;
        }
      });
      setActive(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, offset]);

  return active;
}
