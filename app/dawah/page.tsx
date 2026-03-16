import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, Mic, GraduationCap, Compass, Calendar, User } from 'lucide-react'

export const metadata: Metadata = {
  title: 'شأن الدعوة',
  description: 'مقالات وخطب ودروس وتوجيهات دعوية من جمعية المعالي للعلوم والتربية',
}

const subcategories = [
  { label: 'مقالات', href: '/dawah/articles', icon: <BookOpen size={24} />, color: '#0a99f5', bg: '#eff8ff', count: '١٥٠+' },
  { label: 'خطب', href: '/dawah/khutab', icon: <Mic size={24} />, color: '#2ed166', bg: '#f0fdf4', count: '٨٠+' },
  { label: 'دروس', href: '/dawah/lessons', icon: <GraduationCap size={24} />, color: '#f59e0b', bg: '#fffbeb', count: '٢٠٠+' },
  { label: 'توجيهات', href: '/dawah/guidance', icon: <Compass size={24} />, color: '#8b5cf6', bg: '#f5f3ff', count: '٦٠+' },
]

const articles = [
  { id: 1, cat: 'مقالات', catColor: '#0a99f5', catBg: '#eff8ff', title: 'فقه الأولويات في العمل الدعوي', author: 'فريق التحرير', date: '١٠ مارس ٢٠٢٦', excerpt: 'من أهم ما يحتاجه الداعية فقه الأولويات — أن يعرف ما يُقدَّم وما يُؤخَّر في مسيرته الدعوية.' },
  { id: 2, cat: 'خطب', catColor: '#2ed166', catBg: '#f0fdf4', title: 'خطبة الجمعة: التوبة والإنابة إلى الله', author: 'شيخ عبد الرحمن', date: '٧ مارس ٢٠٢٦', excerpt: 'خطبة مؤثرة في باب التوبة والرجوع إلى الله، تتناول شروط التوبة النصوح وعلاماتها.' },
  { id: 3, cat: 'دروس', catColor: '#f59e0b', catBg: '#fffbeb', title: 'دروس في السيرة النبوية — الجزء الأول', author: 'الشيخ محمد الأمين', date: '٥ مارس ٢٠٢٦', excerpt: 'سلسلة دروس علمية في السيرة النبوية المشرفة، تعتمد المنهجية العلمية في العرض والتحليل.' },
  { id: 4, cat: 'توجيهات', catColor: '#8b5cf6', catBg: '#f5f3ff', title: 'كيف تبدأ طريقك في الدعوة إلى الله', author: 'فريق التحرير', date: '٣ مارس ٢٠٢٦', excerpt: 'دليل عملي للمبتدئين في مجال الدعوة، يوضح الخطوات العملية والأدوات اللازمة للبداية الصحيحة.' },
  { id: 5, cat: 'مقالات', catColor: '#0a99f5', catBg: '#eff8ff', title: 'أثر القرآن الكريم في تزكية النفس', author: 'أ. سعيد المبارك', date: '١ مارس ٢٠٢٦', excerpt: 'كيف يكون القرآن الكريم منهجاً للتزكية والإصلاح النفسي؟ وما آليات الاستفادة منه في هذا الباب؟' },
  { id: 6, cat: 'خطب', catColor: '#2ed166', catBg: '#f0fdf4', title: 'خطبة: الإسلام دين الوسطية والاعتدال', author: 'الشيخ يوسف المختار', date: '٢٨ فبراير ٢٠٢٦', excerpt: 'خطبة تبين مفهوم الوسطية في الإسلام وأنها ليست تفريطاً في الدين بل هي حقيقته الراسخة.' },
]

export default function DawahPage() {
  return (
    <div>
      {/* Hero */}
      <div className="islamic-pattern-bg py-16">
        <div className="container-main text-right">
          <span className="tag-green mb-4 inline-block">محتوى دعوي</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: '#0f3b66' }}>شأن الدعوة</h1>
          <p className="text-xl" style={{ color: '#64748b' }}>مقالات وخطب ودروس وتوجيهات دعوية موثوقة ومتنوعة</p>
        </div>
      </div>

      {/* Subcategories */}
      <section className="section-alt">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {subcategories.map((cat) => (
              <Link href={cat.href} key={cat.label} className="card p-6 text-center group">
                <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-3 transition-transform group-hover:scale-110" style={{ background: cat.bg, color: cat.color }}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#0f3b66' }}>{cat.label}</h3>
                <p className="text-xs font-semibold" style={{ color: cat.color }}>{cat.count} مادة</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section">
        <div className="container-main">
          <h2 className="text-3xl font-bold mb-8 text-right" style={{ color: '#0f3b66' }}>أحدث المحتوى الدعوي</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item) => (
              <Link href={`/dawah/${item.id}`} key={item.id} className="card block p-5 group text-right">
                <span className="text-xs font-semibold px-2 py-1 rounded-full mb-3 inline-block" style={{ background: item.catBg, color: item.catColor }}>
                  {item.cat}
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
