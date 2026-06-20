/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0F0C20',
          card: '#161233',
          border: '#2A2454',
          accent: '#3B82F6',
          purple: '#8B5CF6',
          pink: '#EC4899',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          text: '#F3F4F6',
          textMuted: '#9CA3AF'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        glassSm: '0 4px 16px 0 rgba(31, 38, 135, 0.25)',
      },
      backdropBlur: {
        glass: '12px',
      }
    },
  },
  plugins: [],
}
