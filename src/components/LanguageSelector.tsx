import { CustomDropdown } from './CustomDropdown';
import { useLanguage } from '../hooks/useLanguage';

export const LanguageSelector = () => {
    const { lang, setLang } = useLanguage();

    return (
        <CustomDropdown
            options={[
                { value: 'es', label: 'ES' },
                { value: 'en', label: 'EN' },
            ]}
            value={lang}
            onChange={(value) => setLang(value as 'es' | 'en')}
            label="Idioma"
        />
    );
};
