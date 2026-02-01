import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Card } from '@/components/ui/Card';

export default function UsersPage() {
    const users = [
        { name: "أحمد سعيد", email: "ahmed@example.com", role: "مقرئ", avatar: "AS" },
        { name: "سارة محمد", email: "sarah@example.com", role: "مشرف", avatar: "SM" },
        { name: "خالد بن الوليد", email: "khalid@example.com", role: "ضيف", avatar: "KA" },
        { name: "يوسف علي", email: "yousef@example.com", role: "مستمع", avatar: "YA" },
        { name: "د. عمر عبدالكافي", email: "omar@example.com", role: "داعية", avatar: "OA" },
    ];

    return (
        <div className="min-h-screen bg-background text-primary pb-20 font-cairo">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-24">
                <div className="mb-12 flex flex-col items-center md:items-start text-center md:text-right">
                    <h1 className="text-4xl font-bold font-amiri tracking-tight mb-2 text-primary">المجتمع</h1>
                    <p className="text-primary/70">إدارة الأصوات والأسماء في منصة راحل</p>
                </div>

                <Card className="border border-ui-border overflow-hidden bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-right">
                            <thead>
                                <tr className="border-b border-ui-border bg-ui-muted-bg">
                                    <th className="px-6 py-4 text-xs font-bold text-secondary tracking-widest uppercase font-cairo">العضو</th>
                                    <th className="px-6 py-4 text-xs font-bold text-secondary tracking-widest uppercase font-cairo">البريد الإلكتروني</th>
                                    <th className="px-6 py-4 text-xs font-bold text-secondary tracking-widest uppercase font-cairo">الدور</th>
                                    <th className="px-6 py-4 text-xs font-bold text-secondary tracking-widest uppercase font-cairo">الحالة</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-ui-border">
                                {users.map((user, i) => (
                                    <tr key={i} className="hover:bg-ui-muted-bg/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full border border-primary/10 flex items-center justify-center text-xs font-bold bg-muted text-primary">
                                                    {user.avatar}
                                                </div>
                                                <span className="font-bold text-sm text-primary">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-primary/70 font-mono text-left dir-ltr">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-bold text-primary uppercase tracking-wider">
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
                                                <span className="text-xs text-primary/60">متصل</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-left">
                                            <button className="text-primary/40 hover:text-primary opacity-0 group-hover:opacity-100 transition-all">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </main>
        </div>
    );
}
