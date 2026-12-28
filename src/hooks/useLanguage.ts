import { useEffect, useState } from 'react';

export type Language = 'es' | 'en';

export const useLanguage = () => {
    const [lang, setLang] = useState<Language>(() => {
        const saved = localStorage.getItem('language');
        return saved === 'en' ? 'en' : 'es';
    });

    useEffect(() => {
        document.documentElement.setAttribute('lang', lang);
        localStorage.setItem('language', lang);
        window.dispatchEvent(new CustomEvent<Language>('languagechange', { detail: lang }));
    }, [lang]);

    useEffect(() => {
        const handleLanguageChange = (event: Event) => {
            const customEvent = event as CustomEvent<Language>;
            if (customEvent.detail === 'es' || customEvent.detail === 'en') {
                setLang(customEvent.detail);
            }
        };

        window.addEventListener('languagechange', handleLanguageChange);
        return () => window.removeEventListener('languagechange', handleLanguageChange);
    }, []);

    return { lang, setLang };
};
