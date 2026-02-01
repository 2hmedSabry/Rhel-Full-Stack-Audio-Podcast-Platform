import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = "px-6 py-3 rounded-ui font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm";

  const variants = {
    primary: "button-primary active:scale-[0.98]",
    secondary: "button-secondary active:scale-[0.98]",
    ghost: "bg-transparent text-primary hover:bg-ui-muted-bg"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
