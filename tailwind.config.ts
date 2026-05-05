import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kopi: '#8B5E3C',
        'kopi-dark': '#6b4429',
        'kopi-light': '#a87050',
        cream: '#F5E6D3',
        'cream-dark': '#e8c9a0',
        amber: '#D4A853',
        'amber-dark': '#b8882e',
        parchment: '#FDF8F0',
        espresso: '#3D2B1F',
        sage: '#6B9E6B',
        'sage-dark': '#4e7a4e',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 2px 12px rgba(61, 43, 31, 0.08)',
        'card-hover': '0 4px 20px rgba(61, 43, 31, 0.15)',
      },
    },
  },
  plugins: [],
} satisfies Config
