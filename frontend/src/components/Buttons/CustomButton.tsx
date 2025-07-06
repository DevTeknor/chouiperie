import css from '@/styles/components/buttons/customButton.module.scss';

interface CustomButtonProps {
    onClick?: () => void;
    children: React.ReactNode;
    className?: string;
    textColor?: 'txt-primary' | 'txt-secondary' | 'txt-black' | 'txt-white' | 'txt-pink' | 'txt-red' | 'txt-dark-white';
    background?: 'bg-transparent' | 'bg-black' | 'bg-white' | 'bg-pink' | 'bg-red' | 'bg-gradient' | 'bg-dark-red';
    border?: 'bd-black' | 'bd-white' | 'bd-pink' | 'bd-red';
    type?: 'submit';
}

export default function CustomButton ({ onClick, className, children, textColor, background, type }: CustomButtonProps) {

    return (
        <button className={`${css.customButton} ${className} ${textColor ? css[textColor] : ''} ${background ? css[background] : ''}`} onClick={onClick} type={type ? type : undefined }>
            {children}
        </button>
    )
}