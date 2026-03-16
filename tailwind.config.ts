import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:    '#0a99f5',
          green:   '#2ed166',
          heading: '#0f3b66',
          text:    '#334155',
          muted:   '#64748b',
          surface: '#f8fbfd',
          border:  '#e5eef3',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'Tajawal', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['3.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h1': ['2.5rem',  { lineHeight: '1.3', fontWeight: '700' }],
        'h2': ['2rem',    { lineHeight: '1.4', fontWeight: '600' }],
        'h3': ['1.5rem',  { lineHeight: '1.5', fontWeight: '600' }],
        'h4': ['1.25rem', { lineHeight: '1.5', fontWeight: '500' }],
        'body-lg': ['1.125rem', { lineHeight: '1.8' }],
        'body':    ['1rem',     { lineHeight: '1.8' }],
        'small':   ['0.875rem', { lineHeight: '1.6' }],
        'xs':      ['0.75rem',  { lineHeight: '1.5' }],
      },
      spacing: {
        'section': '5rem',
        'section-sm': '3rem',
      },
      borderRadius: {
        'card': '12px',
        'card-lg': '16px',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(10,153,245,0.06)',
        'card-hover': '0 6px 24px rgba(10,153,245,0.12)',
        'nav': '0 2px 16px rgba(15,59,102,0.08)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
