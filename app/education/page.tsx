import type { Metadata } from 'next'
import Link from 'next/link'
import { Home, Users, School, Star, Calendar, User } from 'lucide-react'

export const metadata: Metadata = {
  title: 'شأن التربية',
  description: 'محتوى تربوي للأسرة والمربين والمعلمين والشباب من جمعية المعالي',
}

const audiences = [
  { label: 'الأسرة', href: '/education/family', icon: <Home size={24} />, color: '#0a99f5', bg: '#eff8ff', count: '٨٠+', desc: 'بناء بيت مسلم سعيد' },
  { label: 'المربون', href: '/education/educators', icon: <Users size={24} />, color: '#2ed166', bg: '#f0fdf4', count: '٦٠+', desc: 'أدوات المربي الناجح' },
  { label: 'المعلمون', href: '/education/teachers', icon: <School size={24} />, color: '#f59e0b', bg: '#fffbeb', count: '٤٥+', desc: 'التربية داخل الفصل' },
  { label: 'الشباب', href: '/education/youth', icon: <Star size={24} />, color: '#8b5cf6', bg: '#f5f3ff', count: '٧٠+', desc: 'بناء شخصية الشاب المسلم' },
]

const articles = [
  { id: 1, aud: 'الأسرة', audColor: '#0a99f5', audBg: '#eff8ff', title: 'كيف تُربي أبناءك على حب القرآن الكريم', author: 'أ. سمية بلحاج', date: '١١ مارس ٢٠٢٦', excerpt: 'أساليب عملية تجعل القرآن الكريم حاضراً في بيتك وقلوب أبنائك من خلال الروتين اليومي.' },
  { id: 2, aud: 'المربون', audColor: '#2ed166', audBg: '#f0fdf4', title: 'مهارات الاستماع الفعّال في التربية', author: 'أ. نور الدين مسعود', date: '٩ مارس ٢٠٢٦', excerpt: 'المربي الناجح يستمع قبل أن يتكلم — كيف تُتقن فن الاستماع لمن تربيهم؟' },
  { id: 3, aud: 'الشباب', audColor: '#8b5cf6', audBg: '#f5f3ff', title: 'الشاب المسلم وإدارة الوقت', author: 'أ. إبراهيم طاهر', date: '٧ مارس ٢٠٢٦', excerpt: 'الوقت هو رأس مال الشاب الحقيقي — دليل عملي لاستثماره في طلب العلم وبناء المستقبل.' },
  { id: 4, aud: 'المعلمون', audColor: '#f59e0b', audBg: '#fffbeb', title: 'التربية بالقدوة داخل الفصل الدراسي', author: 'أ. فاطمة الزهراء', date: '٥ مارس ٢٠٢٦', excerpt: 'المعلم قدوة قبل أن يكون مُعلِّماً — كيف يُجسِّد المعلم القيم التي يُدرِّسها في سلوكه اليومي.' },
  { id: 5, aud: 'الأسرة', audColor: '#0a99f5', audBg: '#eff8ff', title: 'التعامل مع أخطاء الأبناء بالحكمة', author: 'أ. سمية بلحاج', date: '٣ مارس ٢٠٢٦', excerpt: 'لا يربي الصراخ والعقاب المتكرر — كيف تتعامل مع أخطاء أبنائك بأسلوب يُصلح دون أن يجرح.' },
  { id: 6, aud: 'المربون', audColor: '#2ed166', audBg: '#f0fdf4', title: 'بناء الثقة بين المربي والمتربي', author: 'أ. عبد الله الرشيد', date: '١ مارس ٢٠٢٦', excerpt: 'الثقة هي اللبنة الأولى في أي علاقة تربوية ناجحة — كيف تبنيها وتحافظ عليها؟' },
]

export default function EducationPage() {
  return (
    <div>
      {/* Hero */}
      <div className="islamic-pattern-bg py-16">
        <div className="container-main text-right">
          <span className="tag mb-4 inline-block">محتوى تربوي</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: '#0f3b66' }}>شأن التربية</h1>
          <p className="text-xl" style={{ color: '#64748b' }}>محتوى تربوي مصنّف لكل فئة — الأسرة، المربون، المعلمون، الشباب</p>
        </div>
      </div>

      {/* Audiences */}
      <section className="section-alt">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((aud) => (
              <Link href={aud.href} key={aud.label} className="card p-6 text-center group">
                <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-3 transition-transform group-hover:scale-110" style={{ background: aud.bg, color: aud.color }}>
                  {aud.icon}
                </div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#0f3b66' }}>{aud.label}</h3>
                <p className="text-xs mb-1" style={{ color: '#64748b' }}>{aud.desc}</p>
                <p className="text-xs font-semibold" style={{ color: aud.color }}>{aud.count} مادة</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section">
        <div className="container-main">
          <h2 className="text-3xl font-bold mb-8 text-right" style={{ color: '#0f3b66' }}>أحدث المحتوى التربوي</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item) => (
              <Link href={`/education/${item.id}`} key={item.id} className="card block p-5 group text-right">
                <span className="text-xs font-semibold px-2 py-1 rounded-full mb-3 inline-block" style={{ background: item.audBg, color: item.audColor }}>
                  {item.aud}
                </span>
                <h3 className="font-bold leading-6 mb-2 group-hover:text-blue-500 transition-colors" style={{ color: '#0f3b66' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-6 mb-4 line-clamp-2" style={{ color: '#64748b' }}>{item.excerpt}</p>
                <div className="flex items-center justify-end gap-4 text-xs" style={{ color: '#94a3b8' }}>
                  <span className="flex items-center gap-1"><Calendar size={12} />{item.date}</span>
                  <span className="flex items-center gap-1"><User size={12} />{item.author}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <button className="btn-secondary px-10">تحميل المزيد</button>
          </div>
        </div>
      </section>
    </div>
  )
}
