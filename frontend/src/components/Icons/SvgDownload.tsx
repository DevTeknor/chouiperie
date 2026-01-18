import React from 'react';

interface SvgDownloadProps {
    className?: string;
    fill?: string;
    onClick?: () => void;
}

export default function SvgDownload({ className, fill = "currentColor", onClick }: SvgDownloadProps) {
    return (
        <svg
            width="22"
            height="22"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}
        >
            <path
                d="M16.0002 21.3333L9.3335 14.6666L11.2002 12.7333L14.6668 16.1999V5.33325H17.3335V16.1999L20.8002 12.7333L22.6668 14.6666L16.0002 21.3333ZM8.00016 26.6666C7.26683 26.6666 6.63905 26.4055 6.11683 25.8833C5.59461 25.361 5.3335 24.7333 5.3335 23.9999V19.9999H8.00016V23.9999H24.0002V19.9999H26.6668V19.9999C26.6668 24.7333 26.4057 25.361 25.8835 25.8833C25.3613 26.4055 24.7335 26.6666 24.0002 26.6666H8.00016Z"
                fill={fill}
            />
        </svg>
    );
}
