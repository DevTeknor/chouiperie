import css from '@/styles/components/buttons/customButton.module.scss';
import Link from 'next/link';

interface CustomButtonProps {
    onClick?: () => void;
    children: React.ReactNode;
    className?: string;
    textColor?:
        | 'txt-primary'
        | 'txt-secondary'
        | 'txt-black'
        | 'txt-white'
        | 'txt-pink'
        | 'txt-red'
        | 'txt-dark-white'
        | 'txt-dark-red';
    background?:
        | 'bg-transparent'
        | 'bg-black'
        | 'bg-white'
        | 'bg-dark-white'
        | 'bg-pink'
        | 'bg-red'
        | 'bg-gradient'
        | 'bg-dark-red';
    border?: 'bd-black' | 'bd-white' | 'bd-pink' | 'bd-red';
    type?: 'submit';
    link?: string;
    disabled?: boolean;
}

export default function CustomButton({
    onClick,
    className,
    children,
    textColor,
    background,
    border,
    type,
    link,
    disabled,
}: CustomButtonProps) {
    if (link) {
        return (
            <Link
                href={link}
                className={`${css.customButton} ${className} ${
                    textColor ? css[textColor] : ''
                } ${background ? css[background] : ''} ${
                    border ? css[border] : ''
                }`}
            >
                {children}
            </Link>
        );
    }

    return (
        <button
            className={`${css.customButton} ${className} ${
                textColor ? css[textColor] : ''
            } ${background ? css[background] : ''} ${
                border ? css[border] : ''
            }`}
            onClick={onClick}
            type={type ? type : undefined}
            disabled={disabled}
            style={disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
        >
            {children}
        </button>
    );
}
