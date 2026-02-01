import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="text-xs font-medium text-primary/70 uppercase tracking-wider font-cairo">{label}</label>}
            <input
                className={`w-full bg-white border border-ui-border rounded-ui px-4 py-3 text-primary placeholder:text-primary/40 focus:border-accent outline-none transition-all duration-300 font-cairo ${className}`}
                {...props}
            />
        </div>
    );
};
