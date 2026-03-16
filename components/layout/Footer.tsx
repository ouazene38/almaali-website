import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#0f3b66' }} className="text-white">

      {/* Main Footer */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 — About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                style={{ background: '#0a99f5' }}
              >
                م
              </div>
              <div>
                <p className="font-bold">جمعية المعالي</p>
                <p className="text-xs opacity-60">للعلوم والتربية</p>
              </div>
            </div>
            <p className="text-sm leading-7 opacity-70">
              جمعية علمية تربوية دعوية تُعنى بنشر العلم النافع وتعزيز القيم التربوية وبناء مجتمع واعٍ.
            </p>
          </div>

          {/* Column 2 — Sections */}
          <div>
            <h4 className="font-bold mb-4 text-sm" style={{ color: '#0a99f5' }}>أقسام الموقع</h4>
            <ul className="space-y-2 text-sm opacity-70">
              {[
                { label: 'عن الجمعية', href: '/about' },
                { label: 'أنشطة الجمعية', href: '/activities' },
                { label: 'أقلام حرة', href: '/free-articles' },
                { label: 'شأن الدعوة', href: '/dawah' },
                { label: 'شأن التربية', href: '/education' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — More */}
          <div>
            <h4 className="font-bold mb-4 text-sm" style={{ color: '#2ed166' }}>محتوى المنصة</h4>
            <ul className="space-y-2 text-sm opacity-70">
              {[
                { label: 'ملخصات كتب', href: '/book-summaries' },
                { label: 'المرئيات', href: '/media' },
                { label: 'الكتّاب', href: '/authors' },
                { label: 'البحث', href: '/search' },
                { label: 'تواصل معنا', href: '/contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Newsletter */}
          <div>
            <h4 className="font-bold mb-4 text-sm" style={{ color: '#0a99f5' }}>النشرة البريدية</h4>
            <p className="text-sm opacity-70 mb-4">اشترك ليصلك جديد المحتوى والأنشطة</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-3 py-2 rounded-lg text-sm text-gray-800 outline-none"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <button
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                style={{ background: '#0a99f5' }}
              >
                اشترك
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container-main py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-60">
          <p>© {new Date().getFullYear()} جمعية المعالي للعلوم والتربية — جميع الحقوق محفوظة</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:opacity-100 transition-opacity">سياسة الخصوصية</Link>
            <Link href="/terms" className="hover:opacity-100 transition-opacity">الشروط والأحكام</Link>
            <Link href="/sitemap" className="hover:opacity-100 transition-opacity">خريطة الموقع</Link>
          </div>
        </div>
      </div>

    </footer>
  )
}
