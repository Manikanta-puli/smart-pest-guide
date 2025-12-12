/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(36 33% 96%)',
        foreground: 'hsl(155 42% 18%)',
        card: {
          DEFAULT: 'hsl(0 0% 100%)',
          foreground: 'hsl(155 42% 18%)'
        },
        popover: {
          DEFAULT: 'hsl(0 0% 100%)',
          foreground: 'hsl(155 42% 18%)'
        },
        primary: {
          DEFAULT: 'hsl(154 41% 29%)',
          foreground: 'hsl(0 0% 100%)'
        },
        secondary: {
          DEFAULT: 'hsl(130 56% 90%)',
          foreground: 'hsl(154 41% 29%)'
        },
        muted: {
          DEFAULT: 'hsl(130 56% 90%)',
          foreground: 'hsl(155 42% 18%)'
        },
        accent: {
          DEFAULT: 'hsl(147 41% 71%)',
          foreground: 'hsl(155 42% 18%)'
        },
        destructive: {
          DEFAULT: 'hsl(354 78% 56%)',
          foreground: 'hsl(0 0% 100%)'
        },
        warning: {
          DEFAULT: 'hsl(32 100% 49%)',
          foreground: 'hsl(0 0% 100%)'
        },
        border: 'hsl(147 41% 71%)',
        input: 'hsl(147 41% 71%)',
        ring: 'hsl(154 41% 29%)',
        chart: {
          1: 'hsl(12 76% 61%)',
          2: 'hsl(173 58% 39%)',
          3: 'hsl(197 37% 24%)',
          4: 'hsl(43 74% 66%)',
          5: 'hsl(27 87% 67%)'
        }
      },
      borderRadius: {
        lg: '1rem',
        md: 'calc(1rem - 2px)',
        sm: 'calc(1rem - 4px)'
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
};
