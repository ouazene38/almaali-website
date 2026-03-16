import type { Metadata } from 'next'
import { Target, Eye, Heart, Shield, Users, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'عن الجمعية',
  description: 'تعرف على جمعية المعالي للعلوم والتربية — رؤيتها، رسالتها، أهدافها ومجلس إدارتها',
}

const goals = [
  'نشر العلم الشرعي النافع بمختلف الوسائل والأساليب العصرية',
  'دعم التربية الإسلامية للأفراد والأسر والمجتمعات',
  'تكوين المربين والدعاة وتأهيلهم للعمل الميداني',
  'إصدار المحتوى العلمي والتربوي ونشره عبر الإنترنت',
  'إقامة الدورات والملتقيات والبرامج التكوينية',
  'بناء شراكات مع المؤسسات العلمية والتربوية',
]

const boardMembers = [
  { name: 'أ. محمد الأمين', role: 'رئيس الجمعية', initials: 'م.أ' },
  { name: 'أ. عبد الرحمن سعيد', role: 'نائب الرئيس', initials: 'ع.س' },
  { name: 'أ. فاطمة الزهراء', role: 'أمينة الصندوق', initials: 'ف.ز' },
  { name: 'أ. يوسف المختار', role: 'أمين السر', initials: 'ي.م' },
  { name: 'أ. سمية بلحاج', role: 'عضو مجلس الإدارة', initials: 'س.ب' },
  { name: 'أ. إبراهيم طاهر', role: 'عضو مجلس الإدارة', initials: 'إ.ط' },
]

const values = [
  { icon: <Shield size={22} />, title: 'الإخلاص', desc: 'العمل لوجه الله تعالى بعيداً عن الرياء والمصالح الشخصية', color: '#0a99f5' },
  { icon: <Award size={22} />, title: 'الجودة', desc: 'الحرص على تقديم محتوى علمي موثوق ومحكم ومراجع', color: '#2ed166' },
  { icon: <Users size={22} />, title: 'الشمولية', desc: 'خدمة جميع فئات المجتمع بما يناسب احتياج كل فئة', color: '#f59e0b' },
  { icon: <Heart size={22} />, title: 'المحبة', desc: 'التواصل مع الجمهور بروح المحبة والرحمة والنصيحة الصادقة', color: '#8b5cf6' },
]

export default function AboutPage() {
  return (
    <div>

      {/* Page Hero */}
      <div className="islamic-pattern-bg py-16 md:py-24">
        <div className="container-main text-right">
          <span className="tag mb-4 inline-block">تعرف علينا</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0f3b66' }}>
            عن الجمعية
          </h1>
          <p className="text-xl max-w-2xl" style={{ color: '#64748b' }}>
            جمعية المعالي للعلوم والتربية — قصتنا، رؤيتنا، ورسالتنا نحو مجتمع أفضل
          </p>
        </div>
      </div>

      {/* Who We Are */}
      <section className="section">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-right">
              <span className="tag mb-3 inline-block">من نحن</span>
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#0f3b66' }}>
                جمعية علمية تربوية دعوية
              </h2>
              <div className="space-y-4 text-base leading-8" style={{ color: '#64748b' }}>
                <p>
                  جمعية المعالي للعلوم والتربية مؤسسة مسجلة رسمياً، تأسست بهدف نشر العلم النافع وتعزيز القيم التربوية الإسلامية الأصيلة في أوساط المجتمع.
                </p>
                <p>
                  تعمل الجمعية على تقديم محتوى علمي تربوي دعوي عبر منصتها الإعلامية، موجهاً لعموم الناس وطلاب العلم والمربين والدعاة والشباب والأسر.
                </p>
                <p>
                  تؤمن الجمعية أن بناء المجتمعات يبدأ بالعلم والتربية، ولذلك تجعل من نشر المعرفة النافعة رسالتها الأولى.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: '+٥٠٠', label: 'مقال ودرس منشور', color: '#0a99f5' },
                { number: '+١٠٠', label: 'ملخص كتاب', color: '#2ed166' },
                { number: '+١٠', label: 'سنوات عمل مستمر', color: '#f59e0b' },
                { number: '٣', label: 'لغات محتوى', color: '#8b5cf6' },
              ].map((stat) => (
                <div key={stat.label} className="card p-6 text-center">
                  <p className="text-3xl font-bold mb-2" style={{ color: stat.color }}>{stat.number}</p>
                  <p className="text-sm" style={{ color: '#64748b' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-alt">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>الرؤية والرسالة</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8 text-right">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: '#eff8ff', color: '#0a99f5' }}>
                <Eye size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#0f3b66' }}>رؤيتنا</h3>
              <p className="text-base leading-8" style={{ color: '#64748b' }}>
                مجتمع مسلم واعٍ متعلم، قائم على العلم النافع والقيم التربوية الإسلامية الأصيلة، يُسهم في بناء الحضارة الإنسانية انطلاقاً من هديه الرباني.
              </p>
            </div>
            <div className="card p-8 text-right">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: '#f0fdf4', color: '#2ed166' }}>
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#0f3b66' }}>رسالتنا</h3>
              <p className="text-base leading-8" style={{ color: '#64748b' }}>
                نشر العلم الشرعي والمعرفة التربوية بأساليب عصرية، وتكوين الكوادر الدعوية والتربوية، وتقديم محتوى علمي موثوق يصل إلى جميع فئات المجتمع.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="section">
        <div className="container-main">
          <div className="text-center mb-12">
            <span className="tag mb-3 inline-block">ما نسعى إليه</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>أهداف الجمعية</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {goals.map((goal, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-xl text-right" style={{ background: '#f8fbfd' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5" style={{ background: '#0a99f5' }}>
                  {i + 1}
                </div>
                <p className="text-sm leading-7" style={{ color: '#334155' }}>{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-alt">
        <div className="container-main">
          <div className="text-center mb-12">
            <span className="tag mb-3 inline-block">مبادئنا</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>قيمنا المؤسسية</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="card p-6 text-center">
                <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4" style={{ background: `${value.color}15`, color: value.color }}>
                  {value.icon}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#0f3b66' }}>{value.title}</h3>
                <p className="text-sm leading-6" style={{ color: '#64748b' }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section className="section">
        <div className="container-main">
          <div className="text-center mb-12">
            <span className="tag mb-3 inline-block">القيادة</span>
            <h2 className="text-3xl font-bold" style={{ color: '#0f3b66' }}>مجلس الإدارة</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {boardMembers.map((member) => (
              <div key={member.name} className="card p-5 text-center">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-lg mb-4"
                  style={{ background: 'linear-gradient(135deg, #0a99f5, #0f3b66)' }}
                >
                  {member.initials}
                </div>
                <h4 className="font-bold text-sm leading-5 mb-1" style={{ color: '#0f3b66' }}>{member.name}</h4>
                <p className="text-xs" style={{ color: '#94a3b8' }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
