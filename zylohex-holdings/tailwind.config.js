/**
 * ZyloHex Holdings. Design tokens.
 * Every token used in the codebase is defined here and documented in
 * docs/DESIGN.md. Nothing may appear in the UI that is not defined here.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        navy: { DEFAULT: '#0A2F6B', deep: '#071F49', soft: 'rgba(10, 47, 107, 0.08)', line: 'rgba(31, 95, 191, 0.35)' },
        royal: { DEFAULT: '#1F5FBF' },
        electric: { DEFAULT: '#2EA8FF' },
        cyan: { DEFAULT: '#5CCEFF' },
        // Neutrals
        paper: '#FFFFFF', // Primary background
        light: '#F4F7FA', // Secondary background
        mist: '#D9E2EC', // Borders / dividers
        charcoal: { DEFAULT: '#1F2937' }, // Primary text
        slate: { DEFAULT: '#64748B' }, // Secondary text
        // Status
        success: { DEFAULT: '#10B981', ink: '#047857' },
        warning: { DEFAULT: '#F59E0B' },
        error: { DEFAULT: '#EF4444', ink: '#B91C1C' },
      },
      backgroundImage: {
        // Brand gradient (135 degrees): #0A2F6B → #1F5FBF → #2EA8FF
        brand: 'linear-gradient(135deg, #0A2F6B 0%, #1F5FBF 55%, #2EA8FF 100%)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        accent: ['"IM Fell English"', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-1': [
          'clamp(2.75rem, 1.5rem + 6vw, 6rem)',
          { lineHeight: '1.02', letterSpacing: '-0.015em', fontWeight: '500' },
        ],
        'display-2': [
          'clamp(2.25rem, 1.25rem + 3.5vw, 4rem)',
          { lineHeight: '1.08', letterSpacing: '-0.01em', fontWeight: '500' },
        ],
        'display-3': [
          'clamp(1.75rem, 1rem + 2.2vw, 2.75rem)',
          { lineHeight: '1.16', letterSpacing: '-0.005em', fontWeight: '500' },
        ],
        overline: ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.22em', fontWeight: '600' }],
      },
      letterSpacing: {
        overline: '0.22em',
        'wide-2': '0.12em',
      },
      maxWidth: {
        container: '80rem',
        measure: '46rem',
      },
      spacing: {
        section: 'clamp(5rem, 9vw, 8rem)',
      },
      borderRadius: {
        2: '2px',
        4: '4px',
        8: '8px',
        12: '12px',
        pill: '999px',
      },
      boxShadow: {
        panel: '0 1px 2px rgba(0, 0, 0, 0.4), 0 24px 48px -24px rgba(0, 0, 0, 0.6)',
        lift: '0 12px 32px -16px rgba(0, 0, 0, 0.7)',
      },
      transitionDuration: {
        base: '300ms',
        slow: '500ms',
        hero: '1200ms',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'hero-drift': {
          '0%': { transform: 'scale(1) translateY(0)' },
          '100%': { transform: 'scale(1.08) translateY(-1.5%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 700ms cubic-bezier(0.25, 1, 0.5, 1) both',
        'fade-in': 'fade-in 900ms ease-out both',
        'hero-drift': 'hero-drift 28s cubic-bezier(0.25, 1, 0.5, 1) infinite alternate',
      },
    },
  },
  plugins: [],
};
