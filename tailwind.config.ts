import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1F6F5C', dark: '#154F41', light: '#2E8C74' },
        accent: { DEFAULT: '#C97B2C', light: '#E0A15C' },
        canvas: { DEFAULT: '#FFFFFF', subtle: '#F6F4F0', deep: '#EFEBE4' },
        ink: { DEFAULT: '#1C1C1A', muted: '#5F6B66', faint: '#8A9490' },
        line: '#E5E2DC',
        suit: { 1: '#D8B7A0', 2: '#E8E4C8', 3: '#C7D9C0', 4: '#6FA892', 5: '#1F6F5C' },
        state: { success: '#2E7D32', warn: '#B8860B', danger: '#C0392B' },
      },
      fontFamily: {
        sans: ['PingFang SC', 'Microsoft YaHei', 'Source Han Sans SC', 'Noto Sans CJK SC', 'system-ui', 'sans-serif'],
        num: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { content: '1200px', prose: '760px' },
      borderRadius: { card: '12px', image: '16px' },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,.06)',
        pop: '0 8px 24px rgba(0,0,0,.08)',
      },
      transitionTimingFunction: { drawer: 'cubic-bezier(.32,.72,0,1)' },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up': { from: { transform: 'translateY(8px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
      },
      animation: { 'fade-in': 'fade-in .25s ease-out', 'slide-up': 'slide-up .25s ease-out' },
    },
  },
  plugins: [],
};

export default config;