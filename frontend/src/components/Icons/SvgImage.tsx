import React from 'react';

export default function SvgImage({ className, fill = "currentColor" }: { className?: string, fill?: string }) {
    return (
        <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
             <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke={fill} strokeWidth="2"/>
             <circle cx="8.5" cy="8.5" r="1.5" fill={fill}/>
             <polyline points="21 15 16 10 5 21" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
}
