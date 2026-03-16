'use client'
import { useState } from 'react'
import { Mail, CheckCircle } from 'lucide-react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  return (
    <section
      className="py-20"
      style={{ background: 'linear-gradient(135deg, #0f3b66 0%, #0a99f5 100%)' }}
    >
      <div className="container-main text-center">

        <div className="max-w-2xl mx-auto">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)' }}
          >
            <Mail size={28} className="text-white" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            اشترك في النشرة البريدية
          </h2>
          <p className="text-white mb-8 text-lg" style={{ opacity: 0.8 }}>
            اشترك ليصلك جديد المقالات والمواد العلمية وأنشطة الجمعية أولاً بأول
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                required
                className="flex-1 px-5 py-3.5 rounded-xl text-sm outline-none text-right"
                style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-xl text-sm font-bold transition-all hover:scale-105"
                style={{ background: '#2ed166', color: 'white' }}
              >
                اشترك الآن
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-3 text-white">
              <CheckCircle size={24} style={{ color: '#2ed166' }} />
              <p className="text-lg font-semibold">شكراً! تم الاشتراك بنجاح ✨</p>
            </div>
          )}

          <p className="text-xs mt-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
            لن نرسل لك محتوى غير مفيد. يمكنك إلغاء الاشتراك في أي وقت.
          </p>
        </div>
      </div>
    </section>
  )
}
