import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
    return (
        <div className={`card-ui rounded-ui-lg overflow-hidden ${className}`}>
            {children}
        </div>
    );
};

export const CardHeader: React.FC<CardProps> = ({ children, className = '' }) => (
    <div className={`p-6 border-b border-ui-border ${className}`}>{children}</div>
);

export const CardBody: React.FC<CardProps> = ({ children, className = '' }) => (
    <div className={`p-6 ${className}`}>{children}</div>
);

export const CardFooter: React.FC<CardProps> = ({ children, className = '' }) => (
    <div className={`p-6 border-t border-ui-border ${className}`}>{children}</div>
);
