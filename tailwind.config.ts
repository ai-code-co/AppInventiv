import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#0b7cff',
          'blue-hover': '#0668d9',
        },
      },
      backgroundImage: {
        'footer-gradient':
          'linear-gradient(180deg, #000000 0%, #050a1a 35%, #143d99 70%, #1a56cc 100%)',
        'enterprise-cta':
          'linear-gradient(90deg, #050b1a 0%, #063a8c 28%, #0055ff 52%, #7eb8ff 78%, #e6f0ff 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config
