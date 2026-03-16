import Link from 'next/link'
import { ArrowLeft, BookOpen, Users } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden islamic-pattern-bg">

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background: 'linear-gradient(135deg, #0a99f5 0%, #2ed166 100%)',
        }}
      />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 md:py-32">

          {/* Text Content */}
          <div className="text-right">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="tag-green text-sm px-4 py-1.5">جمعية مسجلة رسمياً</span>
            </div>

            {/* Title */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ color: '#0f3b66' }}
            >
              جمعية المعالي
              <span className="block mt-2" style={{ color: '#0a99f5' }}>
                للعلوم والتربية
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-lg md:text-xl leading-8 mb-10 max-w-xl"
              style={{ color: '#64748b' }}
            >
              جمعية علمية تربوية دعوية تُعنى بنشر العلم النافع وتعزيز القيم التربوية
              وبناء مجتمع واعٍ قائمٍ على المعرفة والإصلاح.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="btn-primary text-base px-8 py-4">
                <BookOpen size={20} />
                تعرف على الجمعية
              </Link>
              <Link href="/free-articles" className="btn-secondary text-base px-8 py-4">
                استكشف المحتوى
                <ArrowLeft size={20} />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8" style={{ borderTop: '1px solid #e5eef3' }}>
              {[
                { number: '+٥٠٠', label: 'مقال ودرس' },
                { number: '+١٠٠', label: 'ملخص كتاب' },
                { number: '٣', label: 'لغات' },
                { number: '+١٠', label: 'سنوات خبرة' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold" style={{ color: '#0a99f5' }}>{stat.number}</p>
                  <p className="text-sm mt-1" style={{ color: '#64748b' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Side */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">

              {/* Main card */}
              <div className="card p-8 text-center">
                <div
                  className="w-24 h-24 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold"
                  style={{ background: 'linear-gradient(135deg, #0a99f5, #0f3b66)' }}
                >
                  م
                </div>
                <h2 className="text-xl font-bold mb-2" style={{ color: '#0f3b66' }}>
                  جمعية المعالي
                </h2>
                <p className="text-sm mb-6" style={{ color: '#64748b' }}>
                  منصة إعلامية دعوية تربوية متكاملة
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: '📖', label: 'مقالات دعوية' },
                    { icon: '🎓', label: 'محتوى تربوي' },
                    { icon: '📚', label: 'ملخصات كتب' },
                    { icon: '🎬', label: 'مرئيات' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-3 rounded-xl text-center text-sm font-medium"
                      style={{ background: '#f8fbfd', color: '#334155' }}
                    >
                      <span className="text-xl block mb-1">{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div
                className="absolute -top-4 -right-4 px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg"
                style={{ background: '#2ed166' }}
              >
                ✓ محتوى موثوق
              </div>
              <div
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg"
                style={{ background: '#0a99f5' }}
              >
                🌍 ٣ لغات
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
