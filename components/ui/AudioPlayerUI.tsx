import React from 'react';

export const AudioPlayerUI: React.FC = () => {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 card-ui border-t border-ui-border py-4 px-6 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 h-12">
                {/* Track Info */}
                <div className="flex items-center gap-4 w-1/3">
                    <div className="w-12 h-12 bg-ui-border rounded-ui overflow-hidden shrink-0 relative group border border-ui-border">
                        <div className="w-full h-full bg-white/50 flex items-center justify-center">
                            <span className="text-xl">📻</span>
                        </div>
                        {/* Tiny sound wave overlay */}
                        <div className="absolute inset-0 flex items-center justify-center gap-0.5 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="sound-bar w-[2px]! h-4!" style={{ animationDelay: '0s' }}></div>
                            <div className="sound-bar w-[2px]! h-6!" style={{ animationDelay: '0.2s' }}></div>
                            <div className="sound-bar w-px! h-3!" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    </div>
                    <div className="overflow-hidden font-cairo">
                        <div className="text-sm font-bold text-primary truncate flex items-center gap-2">
                            سورة يوسف - تلاوة خاشعة
                            <span className="flex gap-0.5 h-2">
                                <div className="sound-bar w-px! h-full! bg-accent" style={{ animationDelay: '0s' }}></div>
                                <div className="sound-bar w-px! h-full! bg-accent" style={{ animationDelay: '0.2s' }}></div>
                            </span>
                        </div>
                        <div className="text-xs text-primary/60 truncate">الشيخ عبدالباسط عبدالصمد • تسجيلات نادرة</div>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-center gap-1 w-1/3">
                    <div className="flex items-center gap-6">
                        <button className="text-primary/60 hover:text-primary transition-colors transform rotate-180">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="19 20 9 12 19 4 19 20" /><line x1="5" y1="19" x2="5" y2="5" /></svg>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-primary text-white items-center justify-center flex hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                        </button>
                        <button className="text-primary/60 hover:text-primary transition-colors transform rotate-180">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4" /><line x1="19" y1="5" x2="19" y2="19" /></svg>
                        </button>
                    </div>
                    <div className="w-full flex items-center gap-3 dir-ltr">
                        <span className="text-[10px] text-primary/60 tabular-nums font-mono">12:45</span>
                        <div className="flex-1 h-1 bg-ui-border rounded-full group cursor-pointer relative">
                            <div className="absolute top-0 left-0 h-full w-1/3 bg-accent rounded-full"></div>
                        </div>
                        <span className="text-[10px] text-primary/60 tabular-nums font-mono">45:00</span>
                    </div>
                </div>

                {/* Volume & Other */}
                <div className="flex items-center justify-end gap-4 w-1/3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary/70"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>
                    <div className="w-24 h-1 bg-ui-border rounded-full relative">
                        <div className="absolute top-0 left-0 h-full w-2/3 bg-primary rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
