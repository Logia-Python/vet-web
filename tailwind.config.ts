import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // action/primary = emerald-900, action/secondary = emerald-600
        primary: {
          50:  '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          900: '#064e3b',
        },
        surface: {
          DEFAULT: '#ffffff',   // white cards
          muted:   '#f4f4f5',   // bg/secondary-ish (zinc-100)
          subtle:  '#f0fdf4',   // light emerald tint for hover states
        },
        border: {
          DEFAULT: '#d4d4d8',   // border/default from Figma
          strong:  '#a1a1aa',
        },
        content: {
          DEFAULT:  '#18181b',  // text/primary from Figma
          muted:    '#52525b',  // text/secondary from Figma
          inverted: '#ffffff',
        },
        feedback: {
          success: '#10b981',
          warning: '#f59e0b',
          error:   '#ef4444',
          info:    '#3b82f6',
        },
        // bg tokens from Figma (used as page backgrounds)
        bg: {
          primary:   '#dbeafe',
          secondary: '#eff6ff',
        },
        // Figma-provided theme tokens mapped to CSS variables
        theme: {
          primary: 'var(--color-primary)',
          'primary-foreground': 'var(--color-primary-foreground)',
          surface: 'var(--color-card)',
          muted: 'var(--color-muted)',
          content: {
            DEFAULT: 'var(--color-foreground)',
            muted: 'var(--color-muted-foreground)',
          },
          bg: {
            primary: 'var(--color-background)',
            secondary: 'var(--color-input-background)'
          },
          border: 'var(--color-border)',
          destructive: 'var(--color-destructive)',
          accent: 'var(--color-accent)'
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-lg': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display-sm': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-lg': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-md': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        'heading-sm': ['1rem', { lineHeight: '1.5', fontWeight: '600' }],
        'body-lg': ['1rem', { lineHeight: '1.6' }],
        'body-md': ['0.875rem', { lineHeight: '1.6' }],
        'body-sm': ['0.75rem', { lineHeight: '1.5' }],
        label: ['0.75rem', { lineHeight: '1', fontWeight: '500', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        full: '9999px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.07), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
      },
    },
  },
  plugins: [],
} satisfies Config
