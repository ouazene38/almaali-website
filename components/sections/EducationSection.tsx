import Link from 'next/link'
import { ArrowLeft, Home, Users, School, Star } from 'lucide-react'

const audiences = [
  {
    icon: <Home size={28} />,
    title: 'الأسرة',
    desc: 'مواد تربوية موجهة للأسرة المسلمة وبناء بيت سعيد على أسس إسلامية.',
    href: '/education/family',
    color: '#0a99f5',
    bg: '#eff8ff',
    count: '٨٠+ مادة',
  },
  {
    icon: <Users size={28} />,
    title: 'المربون',
    desc: 'أدوات ومناهج لكل من يتولى مهمة التربية في محيطه.',
    href: '/education/educators',
    color: '#2ed166',
    bg: '#f0fdf4',
    count: '٦٠+ مادة',
  },
  {
    icon: <School size={28} />,
    title: 'المعلمون',
    desc: 'موارد تربوية وتعليمية خاصة بالمعلم داخل وخارج الفصل.',
    href: '/education/teachers',
    color: '#f59e0b',
    bg: '#fffbeb',
    count: '٤٥+ مادة',
  },
  {
    icon: <Star size={28} />,
    title: 'الشباب',
    desc: 'محتوى تحفيزي وتوجيهي يخاطب الشباب المسلم بلغة عصرية.',
    href: '/education/youth',
    color: '#8b5cf6',
    bg: '#f5f3ff',
    count: '٧٠+ مادة',
  },
]

export default function EducationSection() {
  return (
    <section className="section-alt">
      <div className="container-main">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="tag mb-2 inline-block">محتوى تربوي</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>شأن التربية</h2>
            <p className="mt-2 text-sm" style={{ color: '#64748b' }}>
              محتوى تربوي مصنّف لكل فئة من فئات المجتمع
            </p>
          </div>
          <Link href="/education" className="hidden md:flex items-center gap-2 text-sm font-semibold" style={{ color: '#0a99f5' }}>
            عرض الكل <ArrowLeft size={16} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((item) => (
            <Link href={item.href} key={item.title} className="card block p-6 group text-right">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: item.bg, color: item.color }}
              >
                {item.icon}
              </div>
              <h3
                className="text-lg font-bold mb-2 group-hover:text-blue-500 transition-colors"
                style={{ color: '#0f3b66' }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-6 mb-4" style={{ color: '#64748b' }}>
                {item.desc}
              </p>
              <span className="text-xs font-semibold" style={{ color: item.color }}>
                {item.count}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
