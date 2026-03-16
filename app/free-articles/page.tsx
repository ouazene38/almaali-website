import type { Metadata } from 'next'
import Link from 'next/link'
import { PenTool, Calendar, User } from 'lucide-react'

export const metadata: Metadata = {
  title: 'أقلام حرة',
  description: 'مقالات حرة من كتّاب ومفكرين متنوعين في شتى المجالات',
}

const tags = ['التربية', 'الدعوة', 'الفكر الإسلامي', 'الأسرة', 'الشباب', 'التعليم', 'المجتمع', 'الثقافة']

const articles = [
  { id: 1, title: 'في ضرورة إصلاح المنظومة التربوية', author: 'أ. محمد بن علي', date: '١٢ مارس ٢٠٢٦', tag: 'التربية', excerpt: 'إن إصلاح منظومة التربية هو المدخل الحقيقي لأي نهضة شاملة، لأن الأمم لا تنهض بالثروات بل بالعقول والأخلاق.' },
  { id: 2, title: 'الشباب والهوية في عصر العولمة', author: 'أ. سارة حميدي', date: '٩ مارس ٢٠٢٦', tag: 'الشباب', excerpt: 'يواجه الشباب المسلم اليوم تحدياً حقيقياً في الحفاظ على هويته الإسلامية وسط موجة العولمة الزاحفة.' },
  { id: 3, title: 'دور المسجد في بناء الشخصية المسلمة', author: 'أ. عبد الله الرشيد', date: '٦ مارس ٢٠٢٦', tag: 'الدعوة', excerpt: 'المسجد ليس مجرد مكان للصلاة، بل هو مؤسسة تربوية اجتماعية متكاملة إذا أُحسن توظيفها.' },
  { id: 4, title: 'الأسرة المسلمة أمام تحديات التكنولوجيا', author: 'أ. نور الدين مسعود', date: '٣ مارس ٢٠٢٦', tag: 'الأسرة', excerpt: 'هل يمكن للأسرة المسلمة أن تتعامل مع التكنولوجيا بوعي وانتقائية؟ وكيف نحمي أبناءنا دون عزلهم؟' },
  { id: 5, title: 'الثقافة الإسلامية ودورها في تشكيل الهوية', author: 'أ. فاطمة العلوي', date: '٢٨ فبراير ٢٠٢٦', tag: 'الثقافة', excerpt: 'تشكل الثقافة الإسلامية الركيزة الأساسية للهوية المسلمة عبر الزمان، وهي أداة حصانة في وجه الغزو الثقافي.' },
  { id: 6, title: 'إعادة الاعتبار للعلم الشرعي في المناهج التعليمية', author: 'أ. يوسف البكر', date: '٢٥ فبراير ٢٠٢٦', tag: 'التعليم', excerpt: 'حين يُهمَّش العلم الشرعي في المناهج التعليمية تُنتج أجيالاً منفصلة عن هويتها وتراثها الحضاري.' },
]

const tagColors: Record<string, { bg: string; color: string }> = {
  'التربية':         { bg: '#eff8ff', color: '#0a99f5' },
  'الدعوة':          { bg: '#f0fdf4', color: '#16a34a' },
  'الشباب':          { bg: '#f5f3ff', color: '#7c3aed' },
  'الأسرة':          { bg: '#fffbeb', color: '#d97706' },
  'الثقافة':         { bg: '#fdf2f8', color: '#be185d' },
  'التعليم':         { bg: '#fff1f2', color: '#be123c' },
  'الفكر الإسلامي': { bg: '#f0fdfa', color: '#0d9488' },
  'المجتمع':         { bg: '#fafafa', color: '#52525b' },
}

export default function FreeArticlesPage() {
  return (
    <div>
      {/* Hero */}
      <div className="islamic-pattern-bg py-16">
        <div className="container-main text-right">
          <span className="tag mb-4 inline-block">تنوع في الرأي</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: '#0f3b66' }}>
            أقلام حرة
          </h1>
          <p className="text-xl" style={{ color: '#64748b' }}>
            مقالات حرة من كتّاب ومفكرين متنوعين في شتى المجالات التربوية والفكرية والاجتماعية
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Articles List */}
            <div className="lg:col-span-3 space-y-6">
              {articles.map((article) => {
                const tag = tagColors[article.tag] || { bg: '#f8f8f8', color: '#666' }
                return (
                  <Link
                    href={`/free-articles/${article.id}`}
                    key={article.id}
                    className="card flex gap-5 p-6 group"
                  >
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: '#f0f7ff', color: '#0a99f5' }}
                    >
                      <PenTool size={22} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-right">
                      <div className="flex items-center justify-end gap-3 mb-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: tag.bg, color: tag.color }}>
                          {article.tag}
                        </span>
                      </div>
                      <h2
                        className="text-lg font-bold mb-2 leading-7 group-hover:text-blue-500 transition-colors"
                        style={{ color: '#0f3b66' }}
                      >
                        {article.title}
                      </h2>
                      <p className="text-sm leading-7 mb-3 line-clamp-2" style={{ color: '#64748b' }}>
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-end gap-4 text-xs" style={{ color: '#94a3b8' }}>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> {article.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User size={12} /> {article.author}
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}

              {/* Load More */}
              <div className="text-center pt-4">
                <button className="btn-secondary px-10">تحميل المزيد</button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">

              {/* Tags */}
              <div className="card p-5">
                <h3 className="font-bold mb-4 text-right" style={{ color: '#0f3b66' }}>المواضيع</h3>
                <div className="flex flex-wrap gap-2 justify-end">
                  {tags.map((tag) => {
                    const t = tagColors[tag] || { bg: '#f8f8f8', color: '#666' }
                    return (
                      <button
                        key={tag}
                        className="text-xs font-medium px-3 py-1.5 rounded-full transition-colors hover:opacity-80"
                        style={{ background: t.bg, color: t.color }}
                      >
                        {tag}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Write for Us */}
              <div className="rounded-xl p-5 text-right" style={{ background: 'linear-gradient(135deg, #0f3b66, #0a99f5)' }}>
                <PenTool size={28} className="text-white mb-3 mr-auto ml-0" style={{ marginRight: 'auto', marginLeft: 0 }} />
                <h3 className="font-bold text-white text-lg mb-2">اكتب معنا!</h3>
                <p className="text-white text-sm mb-4" style={{ opacity: 0.8 }}>
                  هل تريد نشر مقالك على منصتنا؟ تواصل معنا وسنسعد بنشر كتاباتك.
                </p>
                <Link
                  href="/contact"
                  className="inline-block px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:opacity-90"
                  style={{ background: 'white', color: '#0f3b66' }}
                >
                  راسلنا الآن
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

