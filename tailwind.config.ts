import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'e-cream': '#F8F3E9',
        'e-light': '#EFE7D8',
        'e-clay': '#C46B3F',
        'e-clay-d': '#A85628',
        'e-olive': '#6B7B3F',
        'e-dark': '#2A2622',
        'e-mid': '#6B5F52',
        'e-border': '#D9CFBC',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
