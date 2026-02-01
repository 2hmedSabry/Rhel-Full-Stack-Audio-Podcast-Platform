import React from 'react';

export const SearchBar: React.FC = () => {
    return (
        <div className="relative w-full max-w-md">
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary/70"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </div>
            <input
                type="text"
                placeholder="ابحث عن قراء، سور، أو خواطر..."
                className="w-full bg-white border border-ui-border rounded-full pr-12 pl-4 py-3 text-sm focus:border-accent outline-none transition-all placeholder:text-primary/40 text-primary font-cairo shadow-sm"
            />
        </div>
    );
};
