import Link from 'next/link'
import { Target, Eye, Heart, ArrowLeft } from 'lucide-react'

const values = [
  {
    icon: <Eye size={28} />,
    title: 'رؤيتنا',
    text: 'مجتمع واعٍ متعلم قائم على العلم النافع والقيم التربوية الإسلامية الأصيلة.',
    color: '#0a99f5',
    bg: '#eff8ff',
  },
  {
    icon: <Target size={28} />,
    title: 'رسالتنا',
    text: 'نشر العلم الشرعي والمعرفة التربوية وتقديمها بأساليب عصرية تصل لجميع الفئات.',
    color: '#2ed166',
    bg: '#f0fdf4',
  },
  {
    icon: <Heart size={28} />,
    title: 'قيمنا',
    text: 'الإخلاص، الجودة، الموثوقية، الشمولية، والحرص على المصلحة العامة.',
    color: '#0f3b66',
    bg: '#f0f7ff',
  },
]

export default function AssociationIntro() {
  return (
    <section className="section">
      <div className="container-main">

        {/* Title */}
        <div className="text-center mb-12">
          <span className="tag mb-3 inline-block">من نحن</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0f3b66' }}>
            نبذة عن جمعية المعالي
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#64748b' }}>
            جمعية المعالي للعلوم والتربية مؤسسة علمية تربوية تهدف إلى نشر العلم الشرعي
            وتعزيز التربية الإيمانية وبناء الوعي المعرفي لدى مختلف فئات المجتمع.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {values.map((item) => (
            <div key={item.title} className="card p-6 text-right">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{ background: item.bg, color: item.color }}
              >
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#0f3b66' }}>
                {item.title}
              </h3>
              <p className="text-sm leading-7" style={{ color: '#64748b' }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/about" className="btn-secondary inline-flex">
            اقرأ المزيد عن الجمعية
            <ArrowLeft size={18} />
          </Link>
        </div>

      </div>
    </section>
  )
}
