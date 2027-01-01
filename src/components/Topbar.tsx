import { useEffect, useState } from 'react';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';
import '../styles/components/Topbar.css';

export const Topbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 24);

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`topbar ${isScrolled ? 'topbar--scrolled' : ''}`}>
            <div className="topbar__actions">
                <LanguageSelector />
                <ThemeToggle />
            </div>
        </header>
    );
};
