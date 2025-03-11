import { useEffect } from 'react';

export const useIntersectionObserver = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    // Reset animation state before adding visible class
                    if (entry.isIntersecting) {
                        entry.target.classList.remove('is-visible');
                        // Force reflow
                        void entry.target.offsetWidth;
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '20px'
            }
        );

        const observeElements = () => {
            const elements = document.querySelectorAll('.fade-in-section');
            elements.forEach(el => {
                el.classList.remove('is-visible');
                observer.observe(el);
            });
        };

        // Initial observation
        observeElements();

        // Re-observe elements when route changes
        document.addEventListener('routeChange', observeElements);

        return () => {
            const elements = document.querySelectorAll('.fade-in-section');
            elements.forEach(el => observer.unobserve(el));
            document.removeEventListener('routeChange', observeElements);
        };
    }, []);
};
