import { CustomDropdown } from './CustomDropdown';
import { useLanguage } from '../hooks/useLanguage';
import '../styles/components/LanguageSelector.css';

export const LanguageSelector = () => {
    const { lang, setLang } = useLanguage();

    return (
        <CustomDropdown
            options={[
                { value: 'es', label: 'Spanish' },
                { value: 'en', label: 'English' },
            ]}
            value={lang}
            onChange={(value) => setLang(value as 'es' | 'en')}
            label=""
            triggerAriaLabel={
                lang === 'es'
                    ? 'Idioma actual: español. Cambiar idioma'
                    : 'Current language: English. Change language'
            }
            triggerTitle={lang === 'es' ? 'Cambiar idioma' : 'Change language'}
            triggerIcon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
            }
        />
    );
};
