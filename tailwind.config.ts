import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1320px',
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      black: '#000000',
      ink: '#101820',
      surface: '#FAF9F6',
      stone: '#F1EFE9',
      muted: '#667078',
      border: '#DCD9D2',
      accent: {
        DEFAULT: '#285746',
        dark: '#1C4034',
        light: '#3C7160',
        tint: '#E7EEEA',
      },
      state: {
        error: '#8B2E2E',
        errorTint: '#F7EAEA',
        success: '#285746',
        successTint: '#E7EEEA',
      },
    },
    fontFamily: {
      serif: ['var(--font-serif)', 'Georgia', 'serif'],
      sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      xs: ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
      sm: ['0.9375rem', { lineHeight: '1.6' }],
      base: ['1rem', { lineHeight: '1.65' }],
      lg: ['1.1875rem', { lineHeight: '1.65' }],
      xl: ['1.3125rem', { lineHeight: '1.5' }],
      '2xl': ['1.75rem', { lineHeight: '1.3' }],
      '3xl': ['2.25rem', { lineHeight: '1.2' }],
      '4xl': ['3rem', { lineHeight: '1.12' }],
      '5xl': ['3.75rem', { lineHeight: '1.08' }],
      '6xl': ['4.75rem', { lineHeight: '1.03' }],
    },
    borderRadius: {
      none: '0px',
      sm: '2px',
      DEFAULT: '3px',
      md: '4px',
      lg: '6px',
      full: '9999px',
    },
    extend: {
      maxWidth: {
        container: '1320px',
        prose: '680px',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        reveal: 'reveal 600ms cubic-bezier(0.4,0,0.2,1) both',
      },
    },
  },
  plugins: [],
};

export default config;
