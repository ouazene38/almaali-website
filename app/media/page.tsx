import type { Metadata } from 'next'
import Link from 'next/link'
import { Play, Headphones, Clock, Youtube } from 'lucide-react'

export const metadata: Metadata = {
  title: 'المرئيات والمسموعات',
  description: 'محاضرات ودروس صوتية ومرئية من جمعية المعالي للعلوم والتربية',
}

const filters = ['الكل', 'فيديو', 'صوتي', 'محاضرات', 'دروس', 'ندوات']

const mediaItems = [
  { id: 1, type: 'video', title: 'محاضرة: أثر القرآن في تزكية النفس', speaker: 'الشيخ محمد الأمين', duration: '٤٥ د', cat: 'محاضرات', color: '#ef4444', bg: '#fef2f2' },
  { id: 2, type: 'audio', title: 'درس صوتي: مقدمة في علم التزكية', speaker: 'الشيخ عبد الرحمن', duration: '٣٠ د', cat: 'دروس', color: '#0a99f5', bg: '#eff8ff' },
  { id: 3, type: 'video', title: 'ندوة: التربية في عصر الشاشات', speaker: 'أ. فاطمة الزهراء', duration: '٦٠ د', cat: 'ندوات', color: '#ef4444', bg: '#fef2f2' },
  { id: 4, type: 'audio', title: 'سلسلة فقه الأولويات — الحلقة الأولى', speaker: 'الشيخ يوسف المختار', duration: '٢٥ د', cat: 'دروس', color: '#0a99f5', bg: '#eff8ff' },
  { id: 5, type: 'video', title: 'محاضرة: منهج السلف في التربية', speaker: 'الشيخ محمد الأمين', duration: '٩٠ د', cat: 'محاضرات', color: '#ef4444', bg: '#fef2f2' },
  { id: 6, type: 'audio', title: 'دروس في السيرة النبوية — الجزء الأول', speaker: 'أ. إبراهيم طاهر', duration: '٤٠ د', cat: 'دروس', color: '#0a99f5', bg: '#eff8ff' },
  { id: 7, type: 'video', title: 'ندوة: الشباب والهوية الإسلامية', speaker: 'فريق الجمعية', duration: '٧٥ د', cat: 'ندوات', color: '#ef4444', bg: '#fef2f2' },
  { id: 8, type: 'audio', title: 'سلسلة فقه الأولويات — الحلقة الثانية', speaker: 'الشيخ يوسف المختار', duration: '٢٨ د', cat: 'دروس', color: '#0a99f5', bg: '#eff8ff' },
]

export default function MediaPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0f3b66, #0a4d8c)' }} className="py-16">
        <div className="container-main text-right">
          <span className="mb-4 inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
            صوت وصورة
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white">المرئيات والمسموعات</h1>
          <p className="text-xl" style={{ color: 'rgba(255,255,255,0.7)' }}>محاضرات ودروس صوتية ومرئية متنوعة في التربية والدعوة</p>
        </div>
      </div>

      <section className="section">
        <div className="container-main">

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-10 justify-end">
            {filters.map((f, i) => (
              <button
                key={f}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  background: i === 0 ? '#0f3b66' : '#f8fbfd',
                  color: i === 0 ? 'white' : '#334155',
                  border: '1px solid #e5eef3'
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Featured */}
          <div
            className="rounded-2xl p-8 md:p-12 mb-10 text-right"
            style={{ background: 'linear-gradient(135deg, #0f3b66, #0a99f5)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Youtube size={20} className="text-white" style={{ opacity: 0.8 }} />
              <span className="text-white text-sm font-medium" style={{ opacity: 0.8 }}>مميز</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              محاضرة: منهج السلف في التربية والتزكية
            </h2>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.7)' }}>الشيخ عبد الرحمن الأمين — ٩٠ دقيقة</p>
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              style={{ background: 'white', color: '#0f3b66' }}
            >
              <Play size={18} />
              شاهد الآن
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaItems.map((item) => (
              <Link href={`/media/${item.id}`} key={item.id} className="card block overflow-hidden group">
                {/* Thumbnail */}
                <div
                  className="h-40 flex items-center justify-center relative"
                  style={{ background: `linear-gradient(135deg, ${item.bg}, white)` }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: item.color, color: 'white' }}
                  >
                    {item.type === 'video' ? <Play size={22} /> : <Headphones size={22} />}
                  </div>
                  <span
                    className="absolute bottom-2 left-2 text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: item.bg, color: item.color }}
                  >
                    {item.cat}
                  </span>
                </div>
                {/* Info */}
                <div className="p-4 text-right">
                  <h3 className="font-bold text-sm leading-5 mb-2 group-hover:text-blue-500 transition-colors" style={{ color: '#0f3b66' }}>
                    {item.title}
                  </h3>
                  <p className="text-xs mb-2" style={{ color: '#94a3b8' }}>{item.speaker}</p>
                  <div className="flex items-center justify-end gap-1 text-xs" style={{ color: '#64748b' }}>
                    <Clock size={12} />
                    {item.duration}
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
