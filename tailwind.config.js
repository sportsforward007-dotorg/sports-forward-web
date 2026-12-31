/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F3FAF3',
          card: '#FFFFFF',
          border: '#CFE6D2',
          green: '#1B7A34',
          'green-hover': '#155F28',
          orange: '#FF6600',
          'orange-hover': '#FF8533',
          yellow: '#FDCA27',
          navy: '#0A1F44',
          muted: '#475569',
          'on-dark': '#E3F5E5',
          error: '#B42318',
          badge: '#E3F5E5',
          'badge-text': '#155F28',
        },
      },
      boxShadow: {
        brand: '0 10px 30px -10px rgba(10, 31, 68, 0.15)',
        'brand-lg': '0 20px 45px -12px rgba(10, 31, 68, 0.25)',
      },
    },
  },
  plugins: [],
}
