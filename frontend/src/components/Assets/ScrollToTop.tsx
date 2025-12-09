'use client';

import { useEffect, useState } from 'react';
import css from '@/styles/components/assets/scrollToTop.module.scss';
import SvgMoveToTop from '@/components/Svg/SvgMoveToTop';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const header = document.querySelector('[data-main-header]');
        const headerHeight =
            (header && (header as HTMLElement).offsetHeight) || 120;

        const onScroll = () => {
            setIsVisible(window.scrollY > headerHeight);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (!isVisible) return null;

    return (
        <div
            className={css.scrollToTop}
            onClick={handleClick}
            aria-label="Remonter en haut de la page"
        >
            <SvgMoveToTop />
        </div>
    );
}
