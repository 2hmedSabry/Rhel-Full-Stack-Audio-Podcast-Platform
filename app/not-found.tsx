import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background font-cairo p-6 relative overflow-hidden">
            {/* Background Patterns */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
            <div className="absolute top-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-accent/5 blur-3xl pointer-events-none"></div>

            <div className="text-center max-w-lg relative z-10 p-12 rounded-ui-lg border border-ui-border bg-white/40 backdrop-blur-sm shadow-xl shadow-primary/5">
                {/* Icon */}
                <div className="mb-8 relative mx-auto w-32 h-32 flex items-center justify-center">
                    <div className="absolute inset-0 bg-ui-muted-bg rounded-full animate-pulse"></div>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary/50 relative z-10"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>

                    {/* Broken Connection Graphic */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-1 bg-background rotate-45 transform"></div>
                </div>

                {/* Text Content */}
                <h1 className="text-6xl font-amiri font-bold text-primary mb-2">٤٠٤</h1>
                <h2 className="text-2xl font-bold text-primary mb-4">الصفحة غير موجودة</h2>
                <p className="text-primary/70 mb-8 leading-relaxed">
                    يبدو أنك قد ضللت الطريق. الصفحة التي تبحث عنها قد تكون نقلت أو حذفت، أو ربما الرابط غير صحيح.
                </p>

                {/* Action */}
                <div className="flex justify-center">
                    <Link href="/">
                        <Button className="shadow-lg shadow-primary/10">
                            العودة إلى الرئيسية
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
