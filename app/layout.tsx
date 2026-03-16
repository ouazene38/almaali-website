import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'جمعية المعالي للعلوم والتربية',
    template: '%s | جمعية المعالي',
  },
  description: 'جمعية علمية تربوية دعوية تُعنى بنشر العلم النافع وتعزيز القيم التربوية',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
