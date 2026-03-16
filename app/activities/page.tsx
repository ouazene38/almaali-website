import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Newspaper, Image, Video, FileText, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'أنشطة الجمعية',
  description: 'أحدث أخبار وتقارير وصور وفيديوهات جمعية المعالي للعلوم والتربية',
}

const categories = [
  { label: 'الأخبار', href: '/activities/news', icon: <Newspaper size={24} />, color: '#0a99f5', bg: '#eff8ff', count: '١٢٠+ خبر' },
  { label: 'التقارير', href: '/activities/reports', icon: <FileText size={24} />, color: '#2ed166', bg: '#f0fdf4', count: '٤٥ تقرير' },
  { label: 'معرض الصور', href: '/activities/gallery', icon: <Image size={24} />, color: '#f59e0b', bg: '#fffbeb', count: '٣٠٠+ صورة' },
  { label: 'الفيديو', href: '/activities/videos', icon: <Video size={24} />, color: '#ef4444', bg: '#fef2f2', count: '٨٠+ فيديو' },
]

const latestNews = [
  { id: 1, title: 'انطلاق البرنامج التربوي السنوي لجمعية المعالي', date: '١٠ مارس ٢٠٢٦', category: 'أخبار', excerpt: 'أعلنت جمعية المعالي للعلوم والتربية عن انطلاق برنامجها التربوي السنوي الذي يستهدف الأسر والشباب.' },
  { id: 2, title: 'تقرير الدورة العلمية في علوم القرآن الكريم', date: '٥ مارس ٢٠٢٦', category: 'تقارير', excerpt: 'تقرير مفصل عن الدورة العلمية التي نظمتها الجمعية وشارك فيها عدد كبير من طلاب العلم.' },
  { id: 3, title: 'مشاركة الجمعية في الملتقى الوطني للتربية', date: '١ مارس ٢٠٢٦', category: 'أخبار', excerpt: 'شاركت جمعية المعالي بورقة بحثية في الملتقى الوطني للتربية وتنمية الشباب.' },
  { id: 4, title: 'ختام برنامج تكوين المربين الدورة السابعة', date: '٢٢ فبراير ٢٠٢٦', category: 'تقارير', excerpt: 'اختتمت الجمعية برنامج تكوين المربين في دورته السابعة بتخريج ٣٠ مربياً ومربية.' },
  { id: 5, title: 'إطلاق قناة الجمعية الرسمية على يوتيوب', date: '١٥ فبراير ٢٠٢٦', category: 'أخبار', excerpt: 'أطلقت جمعية المعالي قناتها الرسمية على منصة يوتيوب لنشر محتواها العلمي والتربوي.' },
  { id: 6, title: 'ملتقى الأسرة المسلمة في طبعته الثالثة', date: '١٠ فبراير ٢٠٢٦', category: 'تقارير', excerpt: 'نجحت الجمعية في تنظيم الطبعة الثالثة من ملتقى الأسرة المسلمة بمشاركة واسعة.' },
]

const categoryColors: Record<string, { bg: string; color: string }> = {
  'أخبار':   { bg: '#eff8ff', color: '#0a99f5' },
  'تقارير':  { bg: '#f0fdf4', color: '#16a34a' },
}

export default function ActivitiesPage() {
  return (
    <div>
      {/* Hero */}
      <div className="islamic-pattern-bg py-16">
        <div className="container-main text-right">
          <span className="tag mb-4 inline-block">آخر المستجدات</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: '#0f3b66' }}>
            أنشطة الجمعية
          </h1>
          <p className="text-xl" style={{ color: '#64748b' }}>
            أخبار وتقارير وصور وفيديوهات أحدث فعاليات ونشاطات الجمعية
          </p>
        </div>
      </div>

      {/* Categories */}
      <section className="section-alt">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link href={cat.href} key={cat.label} className="card p-6 text-center group">
                <div
                  className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: cat.bg, color: cat.color }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#0f3b66' }}>{cat.label}</h3>
                <p className="text-xs" style={{ color: cat.color }}>{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="section">
        <div className="container-main">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="tag mb-2 inline-block">الأحدث</span>
              <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>آخر الأخبار والتقارير</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((item) => {
              const cat = categoryColors[item.category] || { bg: '#f8f8f8', color: '#666' }
              return (
                <Link href={`/activities/news/${item.id}`} key={item.id} className="card block overflow-hidden group">
                  {/* Image Placeholder */}
                  <div
                    className="h-48 flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #f0f7ff, #e0f2fe)' }}
                  >
                    <Newspaper size={36} style={{ color: '#0a99f5', opacity: 0.3 }} />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full mb-3 inline-block" style={{ background: cat.bg, color: cat.color }}>
                      {item.category}
                    </span>
                    <h3 className="font-bold leading-6 mb-2 group-hover:text-blue-500 transition-colors" style={{ color: '#0f3b66' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm leading-6 mb-4 line-clamp-2" style={{ color: '#64748b' }}>
                      {item.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-xs" style={{ color: '#94a3b8' }}>
                      <Calendar size={12} />
                      {item.date}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-secondary px-10">
              تحميل المزيد
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
