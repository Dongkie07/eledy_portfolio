import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0D1827',
        ink: '#1A2F4B',
        navy: '#1E3F6F',
        denim: '#5B7FA6',
        pearl: '#F9F7F3',
        ivory: '#FFFCF6',
        gold: '#C8913A',
        champagne: '#F5E6C8',
        blush: '#F7E8EE',
        rose: '#EEB8CC'
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        label: ['Josefin Sans', 'Arial Narrow', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 20px 80px rgba(200,145,58,.32)',
        glass: '0 24px 80px rgba(13,24,39,.18)'
      }
    }
  },
  plugins: []
};

export default config;
