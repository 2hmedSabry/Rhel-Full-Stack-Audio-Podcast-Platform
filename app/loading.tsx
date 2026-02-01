import React from 'react';

export default function Loading() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background font-cairo z-[100] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-3xl animate-pulse"></div>

            <div className="relative flex flex-col items-center gap-6">
                {/* Animated Logo Container */}
                <div className="relative w-24 h-24 flex items-center justify-center">
                    {/* Spinning Outer Ring */}
                    <div className="absolute inset-0 border-2 border-primary/10 rounded-full"></div>
                    <div className="absolute inset-0 border-t-2 border-accent rounded-full animate-spin duration-[3s]"></div>

                    {/* Inner Pulsing Circle */}
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>

                    {/* Sound Waves Animation */}
                    <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex gap-1 h-8 items-center">
                        <div className="w-1 bg-accent/50 rounded-full animate-[wave_1s_ease-in-out_infinite] h-2"></div>
                        <div className="w-1 bg-accent/50 rounded-full animate-[wave_1s_ease-in-out_infinite_0.1s] h-4"></div>
                        <div className="w-1 bg-accent/50 rounded-full animate-[wave_1s_ease-in-out_infinite_0.2s] h-2"></div>
                    </div>
                    <div className="absolute -left-4 top-1/2 -translate-y-1/2 flex gap-1 h-8 items-center flex-row-reverse">
                        <div className="w-1 bg-accent/50 rounded-full animate-[wave_1s_ease-in-out_infinite] h-2"></div>
                        <div className="w-1 bg-accent/50 rounded-full animate-[wave_1s_ease-in-out_infinite_0.1s] h-4"></div>
                        <div className="w-1 bg-accent/50 rounded-full animate-[wave_1s_ease-in-out_infinite_0.2s] h-2"></div>
                    </div>
                </div>

                {/* Text */}
                <div className="flex flex-col items-center gap-2">
                    <h3 className="text-lg font-bold text-primary animate-pulse">جاري التحميل</h3>
                    <p className="text-xs text-secondary/80">لحظات من فضلك...</p>
                </div>
            </div>
        </div>
    );
}
