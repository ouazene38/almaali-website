import Link from 'next/link'
import { ArrowLeft, Play, Headphones, Youtube } from 'lucide-react'

const mediaItems = [
  { id: 1, type: 'video', title: 'محاضرة: أثر القرآن في تزكية النفس', duration: '٤٥ دقيقة', icon: <Play size={24} />, color: '#ef4444', bg: '#fef2f2' },
  { id: 2, type: 'audio', title: 'درس صوتي: مقدمة في علم التزكية', duration: '٣٠ دقيقة', icon: <Headphones size={24} />, color: '#0a99f5', bg: '#eff8ff' },
  { id: 3, type: 'video', title: 'ندوة: التربية في عصر الشاشات', duration: '٦٠ دقيقة', icon: <Play size={24} />, color: '#ef4444', bg: '#fef2f2' },
  { id: 4, type: 'audio', title: 'سلسلة: فقه الأولويات — الحلقة الأولى', duration: '٢٥ دقيقة', icon: <Headphones size={24} />, color: '#0a99f5', bg: '#eff8ff' },
]

export default function MediaSection() {
  return (
    <section className="section-alt">
      <div className="container-main">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="tag mb-2 inline-block">صوت وصورة</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>المرئيات والمسموعات</h2>
            <p className="mt-2 text-sm" style={{ color: '#64748b' }}>
              محاضرات ودروس صوتية ومرئية متنوعة
            </p>
          </div>
          <Link href="/media" className="hidden md:flex items-center gap-2 text-sm font-semibold" style={{ color: '#0a99f5' }}>
            عرض الكل <ArrowLeft size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Featured Video — Big */}
          <div
            className="lg:col-span-1 rounded-card-lg overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0f3b66, #0a99f5)' }}
          >
            <div className="p-8 h-full flex flex-col justify-between min-h-64">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Youtube size={20} className="text-white opacity-80" />
                  <span className="text-white text-xs opacity-80 font-medium">مميز على يوتيوب</span>
                </div>
                <h3 className="text-white text-xl font-bold leading-7 mb-3">
                  محاضرة: منهج السلف في التربية والتزكية
                </h3>
                <p className="text-white opacity-70 text-sm">الشيخ عبد الرحمن الأمين</p>
              </div>
              <div className="flex items-center justify-between mt-6">
                <span className="text-white opacity-60 text-xs">٩٠ دقيقة</span>
                <button
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
                  style={{ background: 'white', color: '#0f3b66' }}
                >
                  <Play size={16} />
                  شاهد الآن
                </button>
              </div>
            </div>
          </div>

          {/* Media List */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mediaItems.map((item) => (
              <Link href={`/media/${item.id}`} key={item.id} className="card flex items-start gap-4 p-4 group">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: item.bg, color: item.color }}
                >
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium mb-1 block" style={{ color: item.color }}>
                    {item.type === 'video' ? '📹 فيديو' : '🎵 صوتي'}
                  </span>
                  <h4
                    className="text-sm font-bold leading-5 mb-1 group-hover:text-blue-500 transition-colors line-clamp-2"
                    style={{ color: '#0f3b66' }}
                  >
                    {item.title}
                  </h4>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>{item.duration}</p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
