/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0A0A0A',
          surface: '#111111',
          elevated: '#1A1A1A',
          overlay: '#222222',
          input: '#161616',
        },
        border: {
          subtle: '#1F1F1F',
          default: '#2A2A2A',
          strong: '#3A3A3A',
          accent: '#3B82F6',
        },
        text: {
          primary: '#D4D4D4',
          secondary: '#888888',
          muted: '#555555',
          heading: '#E8E8E8',
          white: '#F5F5F5',
        },
        accent: {
          DEFAULT: '#3B82F6',
          hover: '#60A5FA',
          dim: '#1D4ED8',
          glow: 'rgba(59, 130, 246, 0.15)',
          'glow-strong': 'rgba(59, 130, 246, 0.30)',
        },
        status: {
          success: '#22C55E',
          'success-dim': 'rgba(34, 197, 94, 0.12)',
          warning: '#F59E0B',
          'warning-dim': 'rgba(245, 158, 11, 0.12)',
          danger: '#EF4444',
          'danger-dim': 'rgba(239, 68, 68, 0.12)',
          pending: '#6366F1',
          'pending-dim': 'rgba(99, 102, 241, 0.12)',
        },
        streak: {
          fire: '#F97316',
          glow: 'rgba(249, 115, 22, 0.20)',
        },
        tier: {
          rev1: '#3B82F6',
          rev2: '#8B5CF6',
          rev3: '#06B6D4',
          mastered: '#22C55E',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0, 0, 0, 0.5)',
        'card-hover': '0 0 0 1px #3B82F6, 0 4px 24px rgba(59, 130, 246, 0.30)',
        'btn-glow': '0 0 16px rgba(59, 130, 246, 0.20)',
        'streak-glow': '0 0 12px rgba(249, 115, 22, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'scale-in': 'scaleIn 200ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-in-right': 'slideInRight 250ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
