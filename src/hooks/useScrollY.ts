import { useEffect, useState } from 'react';

/**
 * Posición vertical de scroll, actualizada como mucho una vez por frame.
 * Sin el throttle con requestAnimationFrame, cada evento de scroll provocaba
 * un re-render, lo que hacía que el parallax fuese a tirones en móvil.
 */
export function useScrollY() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Si el usuario prefiere menos movimiento, dejamos el parallax quieto
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return scrollY;
}
