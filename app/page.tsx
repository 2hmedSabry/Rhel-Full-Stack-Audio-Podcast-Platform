import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export default function LandingPage() {
  const categories = ["القرآن الكريم", "التواشيح", "الدروس الدينية", "الأدعية", "سير الصالحين", "تأملات"];

  return (
    <div className="min-h-screen selection:bg-accent/30">
      {/* Navbar */}
      <div className="border-b border-ui-border sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto border-x border-ui-border">
          <div className="text-3xl font-amiri font-bold text-primary flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-primary" fill="currentColor">
                {/* Mihrab Shape */}
                <path d="M50 5 C30 5, 15 25, 15 45 L15 90 C15 92, 17 94, 20 94 L80 94 C83 94, 85 92, 85 90 L85 45 C85 25, 70 5, 50 5 Z M78 88 L22 88 L22 45 C22 30, 35 12, 50 12 C65 12, 78 30, 78 45 L78 88 Z" opacity="0.9" />
                {/* Book Shape */}
                <path d="M28 65 C28 65, 45 75, 50 70 C55 75, 72 65, 72 65 L72 75 C72 75, 55 85, 50 80 C45 85, 28 75, 28 75 Z" fill="#C9B037" />
                {/* Sound Waves */}
                <path d="M40 50 Q50 45 60 50" fill="none" stroke="#C9B037" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
                <path d="M43 40 Q50 36 57 40" fill="none" stroke="#C9B037" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>
            راحل
          </div>
          <div className="flex gap-4 items-center">
            <a href="/login" className="px-4 py-2 text-sm font-medium text-primary hover:text-secondary transition-colors">الدخول</a>
            <Button className="rounded-full px-6 py-2 h-auto text-xs">ابدأ الاستماع</Button>
          </div>
        </nav>
      </div>

      <main className="fade-in">
        {/* Hero Section */}
        <div className="border-b border-ui-border">
          <section className="max-w-7xl mx-auto px-8 py-20 text-center border-x border-ui-border relative overflow-hidden">
            {/* Soft Pattern Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden">
              <div className="absolute top-10 left-10 w-64 h-64 border-2 border-primary rounded-full"></div>
              <div className="absolute bottom-10 right-10 w-96 h-96 border-2 border-accent rounded-full"></div>
            </div>

            {/* Animated Sound Wave Deco */}
            <div className="flex items-end justify-center gap-1.5 mb-10 h-16">
              {[0.1, 0.3, 0.5, 0.2, 0.4, 0.7, 0.2, 0.5, 0.3, 0.6, 0.1].map((delay, i) => (
                <div key={i} className="sound-bar" style={{ animationDelay: `${delay}s` }}></div>
              ))}
            </div>

            <h1 className="text-6xl md:text-8xl font-amiri font-bold text-primary leading-tight mb-6">
              صوت الطمأنينة <br /> <span className="text-secondary italic">والسكينة</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-primary/70 mb-12 font-cairo">
              رحلة روحية تجمع بين جمال التلاوة وعمق الكلمة. استمع إلى باقة مختارة من أرقى الأصوات والنفحات الإيمانية في أي وقت ومن أي مكان.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button className="rounded-full px-10 py-5 text-base shadow-lg shadow-primary/10">استمع الآن</Button>
              <Button variant="secondary" className="rounded-full px-10 py-5 text-base bg-white/50 backdrop-blur-sm">استكشف المكتبة</Button>
            </div>
          </section>
        </div>

        {/* Featured Content Section */}
        <div className="border-b border-ui-border bg-white/20">
          <section className="max-w-7xl mx-auto px-8 py-20 border-x border-ui-border">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div className="w-1 h-8 bg-accent"></div>
                <h2 className="text-3xl font-amiri font-bold text-primary">تلاوات مختارة</h2>
              </div>
              <div className="text-sm font-medium text-secondary hover:text-primary cursor-pointer transition-colors border-b border-secondary/20">عرض الكل</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Main Featured Card */}
              <Card className="md:col-span-2 group cursor-pointer transition-all hover:shadow-xl hover:shadow-primary/5">
                <div className="flex flex-col md:flex-row h-full">
                  <div className="md:w-1/2 bg-muted/30 relative overflow-hidden min-h-[300px]">
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/80 backdrop-blur shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="var(--primary)" className="mr-[-4px]"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                      </div>
                    </div>
                  </div>
                  <CardBody className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="text-xs font-bold text-secondary tracking-widest uppercase mb-2">تلاوة خاشعة • جديد</div>
                    <h3 className="text-3xl font-amiri font-bold text-primary mb-4">نفحات من سورة مريم</h3>
                    <p className="text-base text-primary/60 mb-6">بصوت القارئ الذي يأسر القلوب، استمع لهذه التلاوة التي تفيض بالسكينة والخشوع.</p>
                    <div className="flex items-center gap-3 text-sm text-primary/80">
                      <span className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">🎧</span>
                      <span>١٢ ألف مستمع</span>
                    </div>
                  </CardBody>
                </div>
              </Card>

              {/* Sidebar Cards */}
              <div className="space-y-6">
                {[1, 2].map((i) => (
                  <Card key={i} className="group cursor-pointer hover:shadow-lg transition-all">
                    <CardBody className="p-5 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-2xl">
                        {i === 1 ? '🕌' : '📖'}
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-accent uppercase mb-1">مقترح لك</div>
                        <h3 className="text-lg font-amiri font-bold text-primary line-clamp-1">
                          {i === 1 ? 'دعاء الفجر المستجاب' : 'تفسير سورة الكهف'}
                        </h3>
                      </div>
                    </CardBody>
                  </Card>
                ))}
                <div className="p-8 rounded-ui-lg border-2 border-dashed border-ui-border text-center">
                  <p className="text-sm text-primary/50 mb-4 font-cairo">سجل الآن للحصول على ترشيحات يومية</p>
                  <Button variant="secondary" fullWidth className="rounded-full text-xs">إنشاء حساب مجاني</Button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Categories Section */}
        <section className="max-w-7xl mx-auto px-8 py-24 border-x border-ui-border">
          <h2 className="text-3xl font-amiri font-bold text-center text-primary mb-12">استكشف الأقسام</h2>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {categories.map((cat) => (
              <div key={cat} className="px-10 py-5 bg-white border border-ui-border rounded-full hover:border-accent hover:text-accent hover:shadow-md transition-all cursor-pointer font-medium text-primary/80 font-cairo">
                {cat}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-8 py-16 border-t border-x border-ui-border flex flex-col md:flex-row items-center justify-between gap-8 text-primary/60">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-2xl font-amiri font-bold text-primary">راحل</div>
          <div className="text-sm">© ٢٠٢٦ منصة راحل الصوتية. جميع الحقوق محفوظة.</div>
        </div>
        <div className="flex gap-10 text-sm font-medium">
          <a href="#" className="hover:text-primary transition-colors">عن راحل</a>
          <a href="#" className="hover:text-primary transition-colors">اتصل بنا</a>
          <a href="#" className="hover:text-primary transition-colors">الخصوصية</a>
          <a href="#" className="hover:text-primary transition-colors">الأحكام</a>
        </div>
      </footer>
    </div>
  );
}
