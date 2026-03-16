import Link from 'next/link'
import { ArrowLeft, BookMarked, Download } from 'lucide-react'

const books = [
  { id: 1, title: 'التربية الإسلامية للأولاد', author: 'عبد الله ناصح علوان', category: 'تربية', hasPdf: true },
  { id: 2, title: 'فقه الدعوة', author: 'سعيد حوى', category: 'دعوة', hasPdf: false },
  { id: 3, title: 'مشكلة الأفكار في العالم الإسلامي', author: 'مالك بن نبي', category: 'فكر', hasPdf: true },
  { id: 4, title: 'الطريق إلى القرآن', author: 'إبراهيم السكران', category: 'علوم شرعية', hasPdf: true },
]

const categoryColors: Record<string, { bg: string; color: string }> = {
  'تربية':        { bg: '#eff8ff', color: '#0a99f5' },
  'دعوة':         { bg: '#f0fdf4', color: '#16a34a' },
  'فكر':          { bg: '#f5f3ff', color: '#7c3aed' },
  'علوم شرعية':  { bg: '#fffbeb', color: '#d97706' },
}

export default function BookSummariesSection() {
  return (
    <section className="section">
      <div className="container-main">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="tag mb-2 inline-block">قراءة وإثراء</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>ملخصات الكتب</h2>
            <p className="mt-2 text-sm" style={{ color: '#64748b' }}>
              ملخصات علمية لأبرز الكتب التربوية والدعوية والفكرية
            </p>
          </div>
          <Link href="/book-summaries" className="hidden md:flex items-center gap-2 text-sm font-semibold" style={{ color: '#0a99f5' }}>
            عرض الكل <ArrowLeft size={16} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book) => {
            const cat = categoryColors[book.category] || { bg: '#f8f8f8', color: '#666' }
            return (
              <Link href={`/book-summaries/${book.id}`} key={book.id} className="card block overflow-hidden group">

                {/* Book Cover Placeholder */}
                <div
                  className="h-52 flex flex-col items-center justify-center p-4"
                  style={{ background: `linear-gradient(135deg, ${cat.bg}, white)` }}
                >
                  <BookMarked size={40} style={{ color: cat.color, marginBottom: '12px' }} />
                  <p className="text-xs font-bold text-center leading-5" style={{ color: '#0f3b66' }}>
                    {book.title}
                  </p>
                </div>

                {/* Info */}
                <div className="p-4">
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-full mb-2 inline-block"
                    style={{ background: cat.bg, color: cat.color }}
                  >
                    {book.category}
                  </span>
                  <h3
                    className="font-bold text-sm leading-5 mb-1 group-hover:text-blue-500 transition-colors"
                    style={{ color: '#0f3b66' }}
                  >
                    {book.title}
                  </h3>
                  <p className="text-xs mb-3" style={{ color: '#94a3b8' }}>{book.author}</p>

                  {book.hasPdf && (
                    <div className="flex items-center gap-1 text-xs font-medium" style={{ color: '#2ed166' }}>
                      <Download size={12} />
                      PDF متاح للتحميل
                    </div>
                  )}
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}
