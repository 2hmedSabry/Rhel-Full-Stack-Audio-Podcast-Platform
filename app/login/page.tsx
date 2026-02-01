import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardBody, CardFooter, CardHeader } from '@/components/ui/Card';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-3xl"></div>

            <Card className="w-full max-w-md border border-ui-border shadow-2xl shadow-primary/5 relative z-10">
                <CardHeader className="text-center space-y-4 pt-10">
                    <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2 border-2 border-accent bg-white/50 backdrop-blur">
                        <span className="text-3xl font-amiri font-bold text-primary pt-2">ر</span>
                    </div>
                    <div>
                        <h1 className="text-3xl font-amiri font-bold text-primary">أهلاً بعودتك</h1>
                        <p className="text-sm text-primary/60 font-cairo mt-2">سجل دخولك لمتابعة رحلتك الروحانية</p>
                    </div>
                </CardHeader>
                <CardBody className="space-y-5 px-8">
                    <Input label="البريد الإلكتروني" placeholder="name@example.com" type="email" />
                    <Input label="كلمة المرور" placeholder="••••••••" type="password" />
                    <div className="flex items-center justify-between text-xs font-cairo">
                        <label className="flex items-center gap-2 cursor-pointer text-primary/70 hover:text-primary">
                            <input type="checkbox" className="rounded border-gray-300 text-accent focus:ring-accent" />
                            تذكرني
                        </label>
                        <a href="#" className="text-accent hover:text-accent/80 hover:underline">نسيت كلمة المرور؟</a>
                    </div>
                    <Button fullWidth className="mt-4 shadow-lg shadow-primary/20">تسجيل الدخول</Button>
                </CardBody>
                <CardFooter className="text-center pb-8">
                    <p className="text-sm text-primary/60 font-cairo">
                        ليس لديك حساب؟{' '}
                        <a href="/register" className="text-secondary font-bold hover:underline transition-colors">أنشئ حساباً جديداً</a>
                    </p>
                    <div className="mt-8">
                        <a href="/" className="text-xs text-primary/40 hover:text-primary transition-colors flex items-center justify-center gap-1">
                            العودة للرئيسية
                        </a>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
