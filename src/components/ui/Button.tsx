import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
    size?: 'sm' | 'md' | 'lg';
}

export default function Button({
    children,
    className,
    variant = 'primary',
    size = 'md',
    ...props
}: ButtonProps) {
    const baseStyles = "relative inline-flex items-center justify-center font-bold transition-all active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm";

    const variants = {
        primary: "bg-[#FF8C00] text-white shadow-[0_4px_0_0_#CC7000] hover:bg-[#FFA500] rounded-2xl",
        secondary: "bg-[#4A90E2] text-white shadow-[0_4px_0_0_#357ABD] hover:bg-[#5AA0F2] rounded-2xl",
        success: "bg-[#58CC02] text-white shadow-[0_4px_0_0_#46A302] hover:bg-[#61E002] rounded-2xl",
        danger: "bg-[#FF4B4B] text-white shadow-[0_4px_0_0_#D33131] hover:bg-[#FF5F5F] rounded-2xl",
        ghost: "bg-white text-gray-500 border-2 border-gray-200 hover:bg-gray-50 rounded-2xl",
    };

    const sizes = {
        sm: "px-4 py-2",
        md: "px-6 py-3",
        lg: "px-8 py-4 w-full",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
}
