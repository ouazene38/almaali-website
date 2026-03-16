import Link from 'next/link'
import { Calendar, ArrowLeft, Newspaper } from 'lucide-react'

const activities = [
  {
    id: 1,
    category: 'أخبار',
    categoryColor: '#0a99f5',
    categoryBg: '#eff8ff',
    title: 'انطلاق البرنامج التربوي السنوي لجمعية المعالي',
    excerpt: 'أعلنت جمعية المعالي للعلوم والتربية عن انطلاق برنامجها التربوي السنوي الذي يستهدف الأسر والشباب.',
    date: '١٠ مارس ٢٠٢٦',
    image: null,
  },
  {
    id: 2,
    category: 'تقارير',
    categoryColor: '#2ed166',
    categoryBg: '#f0fdf4',
    title: 'تقرير الدورة العلمية في علوم القرآن الكريم',
    excerpt: 'تقرير مفصل عن الدورة العلمية التي نظمتها الجمعية وشارك فيها عدد كبير من طلاب العلم.',
    date: '٥ مارس ٢٠٢٦',
    image: null,
  },
  {
    id: 3,
    category: 'أخبار',
    categoryColor: '#0a99f5',
    categoryBg: '#eff8ff',
    title: 'مشاركة الجمعية في الملتقى الوطني للتربية',
    excerpt: 'شاركت جمعية المعالي بورقة بحثية في الملتقى الوطني للتربية وتنمية الشباب.',
    date: '١ مارس ٢٠٢٦',
    image: null,
  },
  {
    id: 4,
    category: 'فيديو',
    categoryColor: '#f59e0b',
    categoryBg: '#fffbeb',
    title: 'تغطية مصورة لفعاليات ملتقى الأسرة المسلمة',
    excerpt: 'شاهد التغطية الكاملة لفعاليات ملتقى الأسرة المسلمة الذي نظمته الجمعية.',
    date: '٢٥ فبراير ٢٠٢٦',
    image: null,
  },
]

export default function LatestActivities() {
  return (
    <section className="section-alt">
      <div className="container-main">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="tag mb-2 inline-block">آخر الأخبار</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>
              أحدث أنشطة الجمعية
            </h2>
          </div>
          <Link
            href="/activities"
            className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-80"
            style={{ color: '#0a99f5' }}
          >
            عرض الكل <ArrowLeft size={16} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((item) => (
            <Link href={`/activities/news/${item.id}`} key={item.id} className="card block overflow-hidden group">

              {/* Image placeholder */}
              <div
                className="h-44 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #f0f7ff, #e0f2fe)' }}
              >
                <Newspaper size={40} style={{ color: '#0a99f5', opacity: 0.4 }} />
              </div>

              {/* Content */}
              <div className="p-4">
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-full mb-3 inline-block"
                  style={{ background: item.categoryBg, color: item.categoryColor }}
                >
                  {item.category}
                </span>

                <h3
                  className="font-bold text-sm leading-6 mb-2 group-hover:text-blue-500 transition-colors line-clamp-2"
                  style={{ color: '#0f3b66' }}
                >
                  {item.title}
                </h3>

                <p className="text-xs leading-5 mb-3 line-clamp-2" style={{ color: '#64748b' }}>
                  {item.excerpt}
                </p>

                <div className="flex items-center gap-1 text-xs" style={{ color: '#94a3b8' }}>
                  <Calendar size={12} />
                  {item.date}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="text-center mt-8 md:hidden">
          <Link href="/activities" className="btn-secondary inline-flex">
            عرض جميع الأنشطة <ArrowLeft size={18} />
          </Link>
        </div>

      </div>
    </section>
  )
}
