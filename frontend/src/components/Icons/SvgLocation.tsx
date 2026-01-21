import React from 'react';

interface SvgLocationProps {
    className?: string;
    fill?: string;
    width?: number | string;
    height?: number | string;
}

export default function SvgLocation({ className, fill = "currentColor", width = 24, height = 24 }: SvgLocationProps) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            width={width} 
            height={height} 
            className={className}
            fill={fill}
        >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
    );
}
