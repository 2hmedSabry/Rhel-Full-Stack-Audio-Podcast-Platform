import React from 'react';

export const Navbar: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 card-ui border-b border-ui-border">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <div className="text-2xl font-amiri font-bold text-primary">راحل</div>
                    <div className="hidden md:flex items-center gap-6">
                        <a href="/" className="text-sm font-medium text-primary/70 hover:text-primary transition-colors">الرئيسية</a>
                        <a href="#" className="text-sm font-medium text-primary/70 hover:text-primary transition-colors">المكتبة</a>
                        <a href="#" className="text-sm font-medium text-primary/70 hover:text-primary transition-colors">المقرئين</a>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <div className="w-9 h-9 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-xs font-bold text-primary">
                            مق
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
