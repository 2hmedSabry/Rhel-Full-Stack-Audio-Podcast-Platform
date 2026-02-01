import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardBody, CardFooter, CardHeader } from '@/components/ui/Card';

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute  bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-3xl"></div>
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-3xl"></div>

            <Card className="w-full max-w-md border border-ui-border shadow-2xl shadow-primary/5 relative z-10">
                <CardHeader className="text-center space-y-4 pt-10">
                    <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2 border-2 border-accent bg-white/50 backdrop-blur">
                        <span className="text-3xl font-amiri font-bold text-primary pt-2">ر</span>
                    </div>
                    <div>
                        <h1 className="text-3xl font-amiri font-bold text-primary">حساب جديد</h1>
                        <p className="text-sm text-primary/60 font-cairo mt-2">انضم إلى مجتمع راحل واستمتع بمحتوى حصري</p>
                    </div>
                </CardHeader>
                <CardBody className="space-y-4 px-8">
                    <Input label="الاسم الكامل" placeholder="محمد أحمد" />
                    <Input label="البريد الإلكتروني" placeholder="name@example.com" type="email" />
                    <Input label="كلمة المرور" placeholder="••••••••" type="password" />

                    <Button fullWidth className="mt-4 shadow-lg shadow-primary/20">إنشاء الحساب</Button>
                </CardBody>
                <CardFooter className="text-center pb-8">
                    <p className="text-sm text-primary/60 font-cairo">
                        لديك حساب بالفعل؟{' '}
                        <a href="/login" className="text-secondary font-bold hover:underline transition-colors">سجل دخولك</a>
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
