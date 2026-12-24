
import { useEffect, useRef, useState } from 'react';

export const useScrollReveal = <T extends HTMLElement>() => {
    const ref = useRef<T | null>(null);
    const [isVisible, setIsVisible] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    useEffect(() => {
        const prefersReducedMotion =
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            return;
        }

        const element = ref.current;
        if (!element) return;

        if (!('IntersectionObserver' in window)) {
            queueMicrotask(() => setIsVisible(true));
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};