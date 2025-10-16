/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core System Colors
        background: 'var(--color-background)', // white
        foreground: 'var(--color-foreground)', // gray-900
        border: 'var(--color-border)', // gray-200
        input: 'var(--color-input)', // white
        ring: 'var(--color-ring)', // blue-600
        
        // Card & Surface Colors
        card: {
          DEFAULT: 'var(--color-card)', // white
          foreground: 'var(--color-card-foreground)' // gray-900
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // white
          foreground: 'var(--color-popover-foreground)' // gray-900
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // gray-50
          foreground: 'var(--color-muted-foreground)' // gray-500
        },
        
        // Brand Colors
        primary: {
          DEFAULT: 'var(--color-primary)', // blue-600
          foreground: 'var(--color-primary-foreground)' // white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // sky-500
          foreground: 'var(--color-secondary-foreground)' // white
        },
        
        // Action & State Colors
        accent: {
          DEFAULT: 'var(--color-accent)', // orange-500
          foreground: 'var(--color-accent-foreground)' // white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // red-500
          foreground: 'var(--color-destructive-foreground)' // white
        },
        
        // Status Colors
        success: {
          DEFAULT: 'var(--color-success)', // emerald-500
          foreground: 'var(--color-success-foreground)' // white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // amber-500
          foreground: 'var(--color-warning-foreground)' // white
        },
        error: {
          DEFAULT: 'var(--color-error)', // red-500
          foreground: 'var(--color-error-foreground)' // white
        },
        
        // Extended Brand Palette
        'trust-builder': {
          DEFAULT: 'var(--color-trust-builder)', // blue-500
          foreground: 'var(--color-trust-builder-foreground)' // white
        },
        'transit-green': {
          DEFAULT: 'var(--color-transit-green)', // emerald-400
          foreground: 'var(--color-transit-green-foreground)' // white
        },
        'action-blue': {
          DEFAULT: 'var(--color-action-blue)', // blue-700
          foreground: 'var(--color-action-blue-foreground)' // white
        },
        
        // Text Hierarchy
        'text-primary': 'var(--color-text-primary)', // gray-900
        'text-secondary': 'var(--color-text-secondary)' // gray-500
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      fontSize: {
        'display-lg': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }], // 56px
        'display-md': ['3rem', { lineHeight: '1.1', fontWeight: '700' }], // 48px
        'display-sm': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }], // 40px
        'heading-xl': ['2rem', { lineHeight: '1.25', fontWeight: '600' }], // 32px
        'heading-lg': ['1.75rem', { lineHeight: '1.3', fontWeight: '600' }], // 28px
        'heading-md': ['1.5rem', { lineHeight: '1.35', fontWeight: '600' }], // 24px
        'heading-sm': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }], // 20px
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }], // 18px
        'body-md': ['1rem', { lineHeight: '1.6', fontWeight: '400' }], // 16px
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }], // 14px
        'caption': ['0.75rem', { lineHeight: '1.4', fontWeight: '500' }] // 12px
      },
      spacing: {
        'brand-xs': 'var(--spacing-xs)', // 8px
        'brand-sm': 'var(--spacing-sm)', // 12px
        'brand-md': 'var(--spacing-md)', // 16px
        'brand-lg': 'var(--spacing-lg)', // 24px
        'brand-xl': 'var(--spacing-xl)', // 32px
        'brand-2xl': 'var(--spacing-2xl)', // 48px
        'brand-3xl': 'var(--spacing-3xl)' // 64px
      },
      borderRadius: {
        'brand-sm': '4px',
        'brand-md': '8px',
        'brand-lg': '12px',
        'brand-xl': '16px'
      },
      boxShadow: {
        'subtle': 'var(--shadow-subtle)',
        'elevation': 'var(--shadow-elevation)',
        'brand': 'var(--shadow-brand)'
      },
      animation: {
        'pulse-live': 'livePulse 2.5s ease-in-out infinite',
        'route-trace': 'traceRoute 3s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'heartbeat': 'heartbeat 2s ease-in-out infinite',
        'slide-in-right': 'slideInRight 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      },
      keyframes: {
        livePulse: {
          '0%, 100%': { 
            transform: 'scale(1)', 
            opacity: '0.7' 
          },
          '50%': { 
            transform: 'scale(1.08)', 
            opacity: '1' 
          }
        },
        traceRoute: {
          'to': { 
            strokeDashoffset: '0' 
          }
        },
        heartbeat: {
          '0%, 100%': { 
            transform: 'scale(1)' 
          },
          '50%': { 
            transform: 'scale(1.05)' 
          }
        },
        slideInRight: {
          'from': { 
            transform: 'translateX(100%)', 
            opacity: '0' 
          },
          'to': { 
            transform: 'translateX(0)', 
            opacity: '1' 
          }
        },
        fadeInUp: {
          'from': { 
            transform: 'translateY(20px)', 
            opacity: '0' 
          },
          'to': { 
            transform: 'translateY(0)', 
            opacity: '1' 
          }
        },
        scaleIn: {
          'from': { 
            transform: 'scale(0.95)', 
            opacity: '0' 
          },
          'to': { 
            transform: 'scale(1)', 
            opacity: '1' 
          }
        }
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)'
      },
      backdropBlur: {
        'brand': '4px'
      },
      zIndex: {
        'header': '50',
        'sidebar': '40',
        'modal': '100',
        'toast': '110',
        'tooltip': '120'
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('tailwindcss-animate')
  ],
}