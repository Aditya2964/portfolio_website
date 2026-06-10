import { useEffect, useRef, useState } from 'react';

export default function useIntersectionObserver(options = { triggerOnce: true, threshold: 0.15 }) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);
  const { triggerOnce, threshold } = options;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (triggerOnce) {
          observer.unobserve(entry.target);
        }
      } else if (!triggerOnce) {
        setIsIntersecting(false);
      }
    }, { triggerOnce, threshold });

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [triggerOnce, threshold]);

  return [elementRef, isIntersecting];
}
