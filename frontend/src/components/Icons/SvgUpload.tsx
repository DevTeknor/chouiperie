import React from 'react';

interface SvgUploadProps {
    className?: string;
    fill?: string;
    onClick?: () => void;
}

export default function SvgUpload({ className, fill = "currentColor", onClick }: SvgUploadProps) {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}
        >
            <path
                d="M14.6665 22.6666H17.3332V17.0666L19.4665 19.1999L21.3332 17.3333L15.9998 11.9999L10.6665 17.3333L12.5332 19.1999L14.6665 17.0666V22.6666ZM5.33317 26.6666C4.59984 26.6666 3.97206 26.4055 3.44984 25.8833C2.92761 25.361 2.6665 24.7333 2.6665 23.9999V7.99992C2.6665 7.26659 2.92761 6.63881 3.44984 6.11659C3.97206 5.59436 4.59984 5.33325 5.33317 5.33325H13.3332L15.9998 7.99992H26.6665C27.3998 7.99992 28.0276 8.26103 28.5498 8.78325C29.0721 9.30547 29.3332 9.93325 29.3332 10.6666V23.9999C29.3332 24.7333 29.0721 25.361 28.5498 25.8833C28.0276 26.4055 27.3998 26.6666 26.6665 26.6666H5.33317ZM5.33317 23.9999H26.6665V10.6666H14.8998L12.2332 7.99992H5.33317V23.9999Z"
                fill={fill}
            />
        </svg>
    );
}
