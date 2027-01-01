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
        />
    );
};
