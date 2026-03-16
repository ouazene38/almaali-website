'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Search, Globe, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'الرئيسية', href: '/' },
  {
    label: 'عن الجمعية',
    href: '/about',
    children: [
      { label: 'من نحن', href: '/about/who-we-are' },
      { label: 'الرؤية والرسالة', href: '/about/vision' },
      { label: 'الأهداف', href: '/about/goals' },
      { label: 'مجلس الإدارة', href: '/about/board' },
    ]
  },
  {
    label: 'أنشطة الجمعية',
    href: '/activities',
    children: [
      { label: 'الأخبار', href: '/activities/news' },
      { label: 'التقارير', href: '/activities/reports' },
      { label: 'معرض الصور', href: '/activities/gallery' },
      { label: 'الفيديو', href: '/activities/videos' },
    ]
  },
  { label: 'أقلام حرة', href: '/free-articles' },
  {
    label: 'شأن الدعوة',
    href: '/dawah',
    children: [
      { label: 'مقالات', href: '/dawah/articles' },
      { label: 'خطب', href: '/dawah/khutab' },
      { label: 'دروس', href: '/dawah/lessons' },
      { label: 'توجيهات دعوية', href: '/dawah/guidance' },
    ]
  },
  {
    label: 'شأن التربية',
    href: '/education',
    children: [
      { label: 'الأسرة', href: '/education/family' },
      { label: 'المربون', href: '/education/educators' },
      { label: 'المعلمون', href: '/education/teachers' },
      { label: 'الشباب', href: '/education/youth' },
    ]
  },
  { label: 'ملخصات كتب', href: '/book-summaries' },
  { label: 'المرئيات', href: '/media' },
  { label: 'تواصل معنا', href: '/contact' },
]

const languages = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [langOpen, setLangOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState('ar')

  return (
    <header className="sticky top-0 z-50 bg-white shadow-nav">

      {/* ===== TOP BAR ===== */}
      <div style={{ background: '#0f3b66' }} className="text-white text-xs py-2">
        <div className="container-main flex items-center justify-between">
          <p className="opacity-80">بسم الله الرحمن الرحيم</p>
          <div className="flex items-center gap-4">
            <a href="mailto:info@almaali.org" className="opacity-80 hover:opacity-100 transition-opacity">
              info@almaali.org
            </a>
            <span className="opacity-40">|</span>
            <div className="flex items-center gap-3">
              {/* Social Icons */}
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">يوتيوب</a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">تيليجرام</a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN HEADER ===== */}
      <div className="container-main">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
              style={{ background: 'linear-gradient(135deg, #0a99f5, #0f3b66)' }}
            >
              م
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-base md:text-lg leading-tight" style={{ color: '#0f3b66' }}>
                جمعية المعالي
              </p>
              <p className="text-xs" style={{ color: '#64748b' }}>للعلوم والتربية</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:text-blue-500"
                  style={{ color: '#334155' }}
                >
                  {link.label}
                  {link.children && <ChevronDown size={14} />}
                </Link>

                {/* Dropdown */}
                {link.children && activeDropdown === link.href && (
                  <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-xl shadow-lg border py-2 z-50"
                       style={{ borderColor: '#e5eef3' }}>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm transition-colors hover:bg-blue-50"
                        style={{ color: '#334155' }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">

            {/* Search */}
            <button
              className="p-2 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#64748b' }}
              aria-label="بحث"
            >
              <Search size={20} />
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
                style={{ color: '#334155' }}
              >
                <Globe size={16} />
                <span className="hidden sm:inline">
                  {languages.find(l => l.code === currentLang)?.label}
                </span>
                <ChevronDown size={14} />
              </button>
              {langOpen && (
                <div className="absolute top-full left-0 mt-1 w-36 bg-white rounded-xl shadow-lg border py-2 z-50"
                     style={{ borderColor: '#e5eef3' }}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setCurrentLang(lang.code); setLangOpen(false) }}
                      className={`block w-full text-right px-4 py-2 text-sm transition-colors hover:bg-blue-50 ${
                        currentLang === lang.code ? 'text-blue-500 font-semibold' : ''
                      }`}
                      style={{ color: currentLang === lang.code ? '#0a99f5' : '#334155' }}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#334155' }}
              aria-label="القائمة"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {mobileOpen && (
        <div className="lg:hidden border-t bg-white" style={{ borderColor: '#e5eef3' }}>
          <div className="container-main py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-blue-50"
                  style={{ color: '#334155' }}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="mr-4 mt-1 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-2 rounded-lg text-xs transition-colors hover:bg-blue-50"
                        style={{ color: '#64748b' }}
                      >
                        — {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </header>
  )
}
