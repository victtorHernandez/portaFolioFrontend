import { useEffect, useState } from 'react';

export const useResponsiveLayout = () => {
    const [isMobile, setIsMobile] = useState(
        window.matchMedia('(max-width: 767px)').matches,
    );
    const [isTablet, setIsTablet] = useState(
        window.matchMedia('(min-width: 768px) and (max-width: 1100px)').matches,
    );

    useEffect(() => {
        const mobileQuery = window.matchMedia('(max-width: 767px)');
        const tabletQuery = window.matchMedia(
            '(min-width: 768px) and (max-width: 1100px)',
        );

        const updateLayout = () => {
            setIsMobile(mobileQuery.matches);
            setIsTablet(tabletQuery.matches);
        };

        mobileQuery.addEventListener('change', updateLayout);
        tabletQuery.addEventListener('change', updateLayout);
        updateLayout();

        return () => {
            mobileQuery.removeEventListener('change', updateLayout);
            tabletQuery.removeEventListener('change', updateLayout);
        };
    }, []);

    return { isMobile, isTablet };
};
