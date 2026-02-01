import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { SearchBar } from '@/components/ui/SearchBar';
import { AudioPlayerUI } from '@/components/ui/AudioPlayerUI';
import { Card, CardBody } from '@/components/ui/Card';

export default function DashboardPage() {
    const episodes = [
        { title: "فضل الصبر والرضا", duration: "15:00", guest: "الشيخ محمد متولي الشعراوي" },
        { title: "تلاوة هادئة قبل النوم", duration: "32:15", guest: "القارئ هزاع البلوشي" },
        { title: "خواطر قرآنية - سورة الكهف", duration: "58:20", guest: "د. أحمد خيري العمري" },
        { title: "أذكار الصباح والمساء", duration: "12:10", guest: "الشيخ مشاري العفاسي" },
        { title: "قصة يوسف عليه السلام", duration: "45:00", guest: "الشيخ نبيل العوضي" },
    ];

    return (
        <div className="min-h-screen bg-background pb-32 font-cairo">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-24">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-amiri font-bold text-primary mb-2">صباح الخير، أحمد</h1>
                        <p className="text-primary/70">أكمل رحلتك الروحانية من حيث توقفت</p>
                    </div>
                    <SearchBar />
                </div>

                {/* Recently Played grid */}
                <section className="mb-12">
                    <h2 className="text-xs font-bold text-secondary tracking-widest uppercase mb-6 flex items-center gap-2">
                        <span className="w-1 h-1 bg-secondary rounded-full"></span>
                        استمعت مؤخراً
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <Card key={i} className="border border-ui-border hover:border-accent hover:shadow-lg transition-all cursor-pointer group bg-white">
                                <div className="aspect-video bg-muted relative overflow-hidden">
                                    {/* Placeholder Image Effect */}
                                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full border border-primary/20 bg-white/50 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--primary)" className="mr-[-2px]"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                        </div>
                                    </div>
                                </div>
                                <CardBody className="p-4">
                                    <h3 className="text-sm font-bold text-primary truncate">سورة الرحمن {i}</h3>
                                    <p className="text-xs text-secondary mt-1">تلاوات مختارة • الحلقة {12 + i}</p>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* List View */}
                <section>
                    <h2 className="text-xs font-bold text-secondary tracking-widest uppercase mb-6 flex items-center gap-2">
                        <span className="w-1 h-1 bg-secondary rounded-full"></span>
                        الأكثر استماعاً اليوم
                    </h2>
                    <div className="space-y-2">
                        {episodes.map((ep, i) => (
                            <div
                                key={i}
                                className="group flex items-center gap-4 p-4 rounded-ui bg-white hover:bg-white/80 border border-transparent hover:border-accent/30 transition-all cursor-pointer"
                            >
                                <div className="w-8 text-sm text-accent font-bold font-mono">{String(i + 1).padStart(2, '0')}</div>
                                <div className="w-12 h-12 rounded-lg bg-muted shrink-0 flex items-center justify-center text-primary/40">
                                    🎧
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-base font-bold text-primary group-hover:text-accent transition-colors truncate">{ep.title}</div>
                                    <div className="text-xs text-primary/60 truncate">{ep.guest}</div>
                                </div>
                                <div className="text-xs text-primary/50 font-mono dir-ltr">{ep.duration}</div>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 hover:bg-highlight rounded-full text-primary">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><circle cx="5" cy="12" r="2" /></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <AudioPlayerUI />
        </div>
    );
}
