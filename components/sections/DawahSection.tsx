import Link from 'next/link'
import { ArrowLeft, BookOpen, Mic, GraduationCap, Compass } from 'lucide-react'

const dawahItems = [
  {
    icon: <BookOpen size={22} />,
    category: 'مقالات',
    href: '/dawah/articles',
    title: 'فقه الأولويات في العمل الدعوي',
    author: 'فريق التحرير',
    color: '#0a99f5',
    bg: '#eff8ff',
  },
  {
    icon: <Mic size={22} />,
    category: 'خطب',
    href: '/dawah/khutab',
    title: 'خطبة الجمعة: التوبة والإنابة إلى الله',
    author: 'شيخ عبد الرحمن',
    color: '#2ed166',
    bg: '#f0fdf4',
  },
  {
    icon: <GraduationCap size={22} />,
    category: 'دروس',
    href: '/dawah/lessons',
    title: 'دروس في السيرة النبوية — الجزء الأول',
    author: 'الشيخ محمد الأمين',
    color: '#f59e0b',
    bg: '#fffbeb',
  },
  {
    icon: <Compass size={22} />,
    category: 'توجيهات',
    href: '/dawah/guidance',
    title: 'كيف تبدأ طريقك في الدعوة إلى الله',
    author: 'فريق التحرير',
    color: '#8b5cf6',
    bg: '#f5f3ff',
  },
]

export default function DawahSection() {
  return (
    <section className="section">
      <div className="container-main">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="tag-green mb-2 inline-block">محتوى دعوي</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>شأن الدعوة</h2>
            <p className="mt-2 text-sm" style={{ color: '#64748b' }}>
              مقالات وخطب ودروس وتوجيهات دعوية متنوعة
            </p>
          </div>
          <Link href="/dawah" className="hidden md:flex items-center gap-2 text-sm font-semibold" style={{ color: '#0a99f5' }}>
            عرض الكل <ArrowLeft size={16} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dawahItems.map((item) => (
            <Link href={item.href} key={item.category} className="card block p-5 group">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: item.bg, color: item.color }}
              >
                {item.icon}
              </div>
              <span className="text-xs font-semibold mb-2 inline-block" style={{ color: item.color }}>
                {item.category}
              </span>
              <h3
                className="font-bold text-sm leading-6 mb-3 group-hover:text-blue-500 transition-colors"
                style={{ color: '#0f3b66' }}
              >
                {item.title}
              </h3>
              <p className="text-xs" style={{ color: '#94a3b8' }}>{item.author}</p>
            </Link>
          ))}
        </div>

        {/* Subcategories bar */}
        <div className="mt-8 flex flex-wrap gap-3">
          {['مقالات دعوية', 'خطب الجمعة', 'دروس علمية', 'توجيهات دعوية'].map((cat) => (
            <Link
              key={cat}
              href="/dawah"
              className="px-4 py-2 rounded-full text-sm font-medium border transition-colors hover:bg-blue-50"
              style={{ borderColor: '#e5eef3', color: '#334155' }}
            >
              {cat}
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
