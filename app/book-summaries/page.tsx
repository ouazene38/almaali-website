import type { Metadata } from 'next'
import Link from 'next/link'
import { BookMarked, Download, Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ملخصات الكتب',
  description: 'ملخصات علمية لأبرز الكتب التربوية والدعوية والفكرية',
}

const categories = ['الكل', 'تربية', 'دعوة', 'فكر', 'علوم شرعية', 'تزكية', 'تاريخ']

const books = [
  { id: 1, title: 'التربية الإسلامية للأولاد', author: 'عبد الله ناصح علوان', category: 'تربية', pages: '١٢ صفحة', hasPdf: true, color: '#0a99f5', bg: '#eff8ff' },
  { id: 2, title: 'فقه الدعوة', author: 'سعيد حوى', category: 'دعوة', pages: '٨ صفحات', hasPdf: false, color: '#2ed166', bg: '#f0fdf4' },
  { id: 3, title: 'مشكلة الأفكار في العالم الإسلامي', author: 'مالك بن نبي', category: 'فكر', pages: '١٠ صفحات', hasPdf: true, color: '#8b5cf6', bg: '#f5f3ff' },
  { id: 4, title: 'الطريق إلى القرآن', author: 'إبراهيم السكران', category: 'علوم شرعية', pages: '٩ صفحات', hasPdf: true, color: '#f59e0b', bg: '#fffbeb' },
  { id: 5, title: 'زاد المعاد في هدي خير العباد', author: 'ابن القيم الجوزية', category: 'تزكية', pages: '١٥ صفحة', hasPdf: true, color: '#0d9488', bg: '#f0fdfa' },
  { id: 6, title: 'الإسلام وأصول الحكم', author: 'عبد الرازق حسن', category: 'فكر', pages: '٧ صفحات', hasPdf: false, color: '#8b5cf6', bg: '#f5f3ff' },
  { id: 7, title: 'رياض الصالحين', author: 'النووي', category: 'تزكية', pages: '٢٠ صفحة', hasPdf: true, color: '#0d9488', bg: '#f0fdfa' },
  { id: 8, title: 'الولاء والبراء في الإسلام', author: 'محمد بن سعيد القحطاني', category: 'علوم شرعية', pages: '١١ صفحة', hasPdf: true, color: '#f59e0b', bg: '#fffbeb' },
]

export default function BookSummariesPage() {
  return (
    <div>
      {/* Hero */}
      <div className="islamic-pattern-bg py-16">
        <div className="container-main text-right">
          <span className="tag mb-4 inline-block">قراءة وإثراء</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: '#0f3b66' }}>ملخصات الكتب</h1>
          <p className="text-xl" style={{ color: '#64748b' }}>ملخصات علمية لأبرز الكتب التربوية والدعوية والفكرية — اقرأ أكثر في وقت أقل</p>
        </div>
      </div>

      <section className="section">
        <div className="container-main">

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={{
                    background: i === 0 ? '#0a99f5' : '#f8fbfd',
                    color: i === 0 ? 'white' : '#334155',
                    border: '1px solid #e5eef3'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="relative">
              <Search size={16} className="absolute right-3 top-3" style={{ color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="ابحث عن كتاب..."
                className="pr-10 pl-4 py-2.5 rounded-xl text-sm outline-none text-right"
                style={{ border: '1.5px solid #e5eef3', background: '#f8fbfd', width: '220px' }}
              />
            </div>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <Link href={`/book-summaries/${book.id}`} key={book.id} className="card block overflow-hidden group">
                {/* Cover */}
                <div
                  className="h-52 flex flex-col items-center justify-center p-4"
                  style={{ background: `linear-gradient(135deg, ${book.bg}, white)` }}
                >
                  <BookMarked size={42} style={{ color: book.color, marginBottom: '12px' }} />
                  <p className="text-xs font-bold text-center leading-5" style={{ color: '#0f3b66' }}>{book.title}</p>
                </div>
                {/* Info */}
                <div className="p-4">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full mb-2 inline-block" style={{ background: book.bg, color: book.color }}>
                    {book.category}
                  </span>
                  <h3 className="font-bold text-sm leading-5 mb-1 group-hover:text-blue-500 transition-colors" style={{ color: '#0f3b66' }}>
                    {book.title}
                  </h3>
                  <p className="text-xs mb-2" style={{ color: '#94a3b8' }}>{book.author}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: '#64748b' }}>{book.pages}</span>
                    {book.hasPdf && (
                      <span className="flex items-center gap-1 text-xs font-medium" style={{ color: '#2ed166' }}>
                        <Download size={11} /> PDF
                      </span>
                    )}
                  </div>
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
