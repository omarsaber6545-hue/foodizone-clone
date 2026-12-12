import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#edfbf2',
          100: '#d3f5df',
          200: '#a9eac1',
          300: '#77dc9c',
          400: '#48cb74',
          500: '#2fb35d',
          600: '#22914a',
          700: '#1e733e',
          800: '#1c5b35',
          900: '#184b2d',
        },
        ink: '#121826',
        navy: '#0f1a2b',
        canvas: '#f7f8fb',
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'var(--font-ibm-plex-arabic)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        '10px': ['10px', '1.4'],
        '11px': ['11px', '1.4'],
        '12px': ['12px', '1.5'],
        '13px': ['13px', '1.5'],
        '14px': ['14px', '1.5'],
        '15px': ['15px', '1.5'],
      },
      spacing: {
        '0.5': '0.125rem',
        '1.5': '0.375rem',
        '2.5': '0.625rem',
        '3.5': '0.875rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'brand': '0 4px 14px 0 rgb(72 203 116 / 0.25)',
        'brand-lg': '0 8px 30px 0 rgb(72 203 116 / 0.3)',
      },
      animation: {
        'spin': 'spin 1s linear infinite',
        'ping': 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-out': 'slideOut 0.3s ease-in',
        'fade-in': 'fadeIn 0.2s ease-out',
        'fade-out': 'fadeOut 0.2s ease-in',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideOut: {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(225deg, rgb(72, 203, 116) 0%, rgb(44, 125, 82) 45%, rgb(22, 58, 53) 100%)',
        'gradient-login': 'linear-gradient(225deg, rgb(72, 203, 116) 0%, rgb(44, 125, 82) 38%, rgb(22, 58, 53) 70%, rgb(15, 26, 43) 100%)',
        'gradient-hero': 'radial-gradient(1200px 500px at 50% -10%, color-mix(in oklch, var(--color-brand-400), white 82%), transparent)',
      },
    },
  },
  plugins: [],
};

export default config;