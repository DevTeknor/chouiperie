import React, { useState, useRef, useEffect } from 'react';
import css from '@/styles/components/form/customSelect.module.scss';

interface Option {
    value: string | number;
    label: string;
}

interface Props {
    value: string | number;
    options: Option[];
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function CustomSelect({ value, options, onChange, placeholder = 'Sélectionner' }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((o) => String(o.value) === String(value));

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (val: string | number) => {
        onChange(String(val));
        setIsOpen(false);
    };

    return (
        <div className={css.customSelect} ref={containerRef}>
            <div 
                className={`${css.selected} ${isOpen ? css.open : ''}`} 
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{selectedOption ? selectedOption.label : placeholder}</span>
                <span className={css.arrow}>▼</span>
            </div>
            
            {isOpen && (
                <div className={css.options}>
                    {options.map((option) => (
                        <div
                            key={option.value}
                            className={`${css.option} ${String(value) === String(option.value) ? css.active : ''}`}
                            onClick={() => handleSelect(option.value)}
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
