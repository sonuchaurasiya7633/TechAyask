'use client';

import { useEffect, useRef, useState } from 'react';

const VARIANT_CLASSES = {
  'fade-up': { hidden: 'opacity-0 translate-y-8', visible: 'opacity-100 translate-y-0' },
  'zoom-up': {
    hidden: 'opacity-0 translate-y-6 scale-[0.94]',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
  'zoom-in': { hidden: 'opacity-0 scale-[0.92]', visible: 'opacity-100 scale-100' },
  'slide-right': { hidden: 'opacity-0 -translate-x-10', visible: 'opacity-100 translate-x-0' },
  'slide-left': { hidden: 'opacity-0 translate-x-10', visible: 'opacity-100 translate-x-0' },
  'blur-in': {
    hidden: 'opacity-0 blur-[8px] translate-y-4',
    visible: 'opacity-100 blur-0 translate-y-0',
  },
  'flip-up': {
    hidden: 'opacity-0 translate-y-8 [transform:perspective(900px)_rotateX(12deg)]',
    visible: 'opacity-100 translate-y-0 [transform:perspective(900px)_rotateX(0deg)]',
  },
  'spring-up': {
    hidden: 'opacity-0 translate-y-10 scale-[0.95]',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
  'clip-up': { hidden: 'opacity-0 translate-y-10', visible: 'opacity-100 translate-y-0' },
};

export default function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 650,
  className = '',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setShown(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const styles = VARIANT_CLASSES[variant] || VARIANT_CLASSES['fade-up'];
  const timing =
    variant === 'spring-up'
      ? 'cubic-bezier(0.22, 1.28, 0.36, 1)'
      : 'cubic-bezier(0.16, 1, 0.3, 1)';

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: timing,
      }}
      className={`transition-all will-change-transform ${shown ? styles.visible : styles.hidden} ${className}`}
    >
      {children}
    </div>
  );
}
