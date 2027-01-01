import {useEffect, useRef, useState, type ReactNode} from 'react';
import '../styles/components/CustomDropdown.css';

export interface DropdownOption {
    value: string;
    label: string;
}

interface CustomDropdownProps {
    options: DropdownOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    triggerIcon?: ReactNode;
    triggerAriaLabel?: string;
    triggerTitle?: string;
}

export const CustomDropdown = ({
    options, 
    value,
    onChange,
    placeholder = 'Seleccionar...',
    label,
    triggerIcon,
    triggerAriaLabel,
    triggerTitle,
}: CustomDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);
    
    const selectedOption = options.find((option) => option.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div className="custom-dropdown" ref={containerRef}>
            {label && <span className="custom-dropdown__label">{label}</span>}

            <button
                    type="button"
                    className="custom-dropdown__trigger"
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    aria-label={triggerAriaLabel}
                    title={triggerTitle}
                    onClick={() => setIsOpen((prev) => !prev)}
            >
                {triggerIcon ? (
                    <span className="custom-dropdown__trigger-icon">{triggerIcon}</span>
                ) : (
                    <span>{selectedOption ? selectedOption.label : placeholder}</span>
                )}
                <span className={`custom-dropdown__arrow ${isOpen ? 'open' : ''}`}>
                    ⬇️
                </span>
            </button>

            {isOpen && (
                <ul className="custom-dropdown__menu" role="listbox">
                    {options.map((option) => (
                        <li
                            key={option.value}
                            role="option"
                            aria-selected={option.value === value}
                        >
                            <button
                                type="button"
                                className={`custom-dropdown__option ${
                                    option.value === value ? 'active' : ''
                                }`}
                                onClick={() => {
                                    onChange(option.value);
                                    setIsOpen(false);
                                }}
                            >
                                {option.label}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
