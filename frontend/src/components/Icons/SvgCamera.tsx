import React from 'react';

interface SvgCameraProps {
    className?: string;
    fill?: string;
    width?: number | string;
    height?: number | string;
}

export default function SvgCamera({ className, fill = "currentColor", width = 24, height = 24 }: SvgCameraProps) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            width={width} 
            height={height} 
            className={className}
            fill={fill}
        >
            <path d="M20 5h-3.17L15 2H9L7.17 5H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 14H4V7h4.05l.59-1h6.72l.59 1H20v12z"/>
            <path d="M12 9c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
        </svg>
    );
}
