'use client'
import { useState } from 'react'
import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div>
      {/* Hero */}
      <div className="islamic-pattern-bg py-16">
        <div className="container-main text-right">
          <span className="tag mb-4 inline-block">نسمعك دائماً</span>
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#0f3b66' }}>تواصل معنا</h1>
          <p className="text-lg" style={{ color: '#64748b' }}>نسعد بتواصلك معنا لأي استفسار أو اقتراح أو مشاركة</p>
        </div>
      </div>

      <section className="section">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#0f3b66' }}>معلومات التواصل</h2>

              {[
                { icon: <Mail size={22} />, title: 'البريد الإلكتروني', value: 'info@almaali.org', color: '#0a99f5' },
                { icon: <Phone size={22} />, title: 'الهاتف', value: '+213 XX XX XX XX', color: '#2ed166' },
                { icon: <MapPin size={22} />, title: 'العنوان', value: 'الجزائر العاصمة، الجزائر', color: '#f59e0b' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}15`, color: item.color }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: '#0f3b66' }}>{item.title}</p>
                    <p className="text-sm" style={{ color: '#64748b' }}>{item.value}</p>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div className="pt-6" style={{ borderTop: '1px solid #e5eef3' }}>
                <p className="font-semibold mb-4" style={{ color: '#0f3b66' }}>تابعنا على</p>
                <div className="flex gap-3">
                  {['يوتيوب', 'تيليجرام', 'تويتر', 'فيسبوك'].map((s) => (
                    <button key={s} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:bg-blue-50" style={{ border: '1px solid #e5eef3', color: '#334155' }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {!sent ? (
                <form onSubmit={handleSubmit} className="card p-8 space-y-5">
                  <h2 className="text-2xl font-bold mb-2" style={{ color: '#0f3b66' }}>أرسل رسالتك</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>الاسم الكامل</label>
                      <input
                        type="text" required
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        placeholder="أدخل اسمك الكامل"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all text-right"
                        style={{ border: '1.5px solid #e5eef3', background: '#f8fbfd' }}
                        onFocus={e => e.target.style.borderColor = '#0a99f5'}
                        onBlur={e => e.target.style.borderColor = '#e5eef3'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>البريد الإلكتروني</label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        placeholder="example@email.com"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all text-right"
                        style={{ border: '1.5px solid #e5eef3', background: '#f8fbfd' }}
                        onFocus={e => e.target.style.borderColor = '#0a99f5'}
                        onBlur={e => e.target.style.borderColor = '#e5eef3'}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>الموضوع</label>
                    <input
                      type="text" required
                      value={form.subject}
                      onChange={e => setForm({...form, subject: e.target.value})}
                      placeholder="موضوع رسالتك"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all text-right"
                      style={{ border: '1.5px solid #e5eef3', background: '#f8fbfd' }}
                      onFocus={e => e.target.style.borderColor = '#0a99f5'}
                      onBlur={e => e.target.style.borderColor = '#e5eef3'}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>الرسالة</label>
                    <textarea
                      required rows={5}
                      value={form.message}
                      onChange={e => setForm({...form, message: e.target.value})}
                      placeholder="اكتب رسالتك هنا..."
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all text-right resize-none"
                      style={{ border: '1.5px solid #e5eef3', background: '#f8fbfd' }}
                      onFocus={e => e.target.style.borderColor = '#0a99f5'}
                      onBlur={e => e.target.style.borderColor = '#e5eef3'}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
                    <Send size={18} />
                    إرسال الرسالة
                  </button>
                </form>
              ) : (
                <div className="card p-12 text-center">
                  <CheckCircle size={60} className="mx-auto mb-4" style={{ color: '#2ed166' }} />
                  <h3 className="text-2xl font-bold mb-2" style={{ color: '#0f3b66' }}>تم الإرسال بنجاح!</h3>
                  <p style={{ color: '#64748b' }}>شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
