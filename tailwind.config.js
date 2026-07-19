/** @type {import('tailwindcss').Config} */

/**
 * Semantic color tokens are defined as CSS variables in src/styles/index.css
 * (light values on :root, dark values on .dark). Components must only use
 * the semantic names below — never raw hex values.
 */
const withVar = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: withVar('--c-primary'),
          hover: withVar('--c-primary-hover'),
          foreground: withVar('--c-on-primary'),
        },
        secondary: withVar('--c-secondary'),
        accent: withVar('--c-accent'),
        background: withVar('--c-background'),
        surface: {
          DEFAULT: withVar('--c-surface'),
          raised: withVar('--c-surface-raised'),
        },
        border: withVar('--c-border'),
        text: withVar('--c-text'),
        muted: withVar('--c-muted'),
        danger: withVar('--c-danger'),
        success: withVar('--c-success'),
        // Raw brand ramp — reserved for decorative gradients only.
        brand: {
          50: '#CAF0F8',
          100: '#90E0EF',
          300: '#00B4D8',
          500: '#0077B6',
          900: '#03045E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgb(3 4 94 / 0.08)',
        card: '0 4px 24px -6px rgb(3 4 94 / 0.10)',
        lifted: '0 16px 48px -12px rgb(3 4 94 / 0.18)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
