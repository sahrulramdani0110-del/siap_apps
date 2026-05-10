import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50:  '#FAF8F3',
          100: '#F5F0E8',
          200: '#EDE6D6',
          300: '#DDD4BC',
          400: '#CEC5AC',
        },
        ink: {
          DEFAULT: '#1C1A14',
          2: '#3D3A2E',
          3: '#6B6652',
          4: '#9A9484',
        },
        gold: {
          DEFAULT: '#B8860B',
          light: '#FDF3D0',
        },
        forest: {
          DEFAULT: '#2D5016',
          light: '#E8F0DC',
          600:   '#4A7C25',
        },
      },
      fontFamily: {
        sans:  ['var(--font-dm-sans)', 'sans-serif'],
        serif: ['var(--font-lora)', 'serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
  plugins: [],
}
export default config
