import { useEffect } from 'react';

const DEFAULT_SELECTOR = '[data-reveal], [data-animate], .reveal-on-scroll';

const useRevealOnScroll = (options = {}) => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const elements = document.querySelectorAll(DEFAULT_SELECTOR);

    if (!elements.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const target = entry.target;
          const animationClass = target.dataset.reveal || target.dataset.animate;

          if (animationClass) {
            target.classList.add(animationClass);
          }

          target.classList.add('is-visible');
          observer.unobserve(target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px', ...options }
    );

    elements.forEach((el) => {
      el.classList.add('is-reveal-ready');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [options]);
};

export default useRevealOnScroll;
