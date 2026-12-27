/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // TereBra palette — Strategy & Developer Reference v2 (8 Dec 2026)
        brand: {
          // TereBra green #7AC943 — CTAs and accents on Forest (5.8:1)
          DEFAULT: '#7AC943',
          500: '#6BBA36',
          600: '#5FA82F',
          // icons and graphics on light (≥3:1)
          700: '#4A8A25',
          // green text on white / ivory (AA: 5.6:1 / 5.1:1)
          800: '#3D7420',
          ink: '#1F3D2B',
        },
        forest: {
          // Forest #1F3D2B — dark bands, footer, anchor colour
          DEFAULT: '#1F3D2B',
          900: '#172E20',
          800: '#24452F',
          700: '#2E5239',
        },
        gold: '#C8A24A', // Savannah gold — accents on Forest (4.9:1)
        'gold-light': '#D8B768', // small gold text on the lighter Forest shades
        soil: '#8B4A2B', // Soil — warm accent text on ivory (6.1:1)
        ochre: '#C98B2E',
        ink: '#2B2B2B', // Charcoal — headings
        body: '#5E6158', // body text (6.3:1 on white)
        line: '#E6E0D2', // warm hairline
        surface: '#FFFFFF',
        muted: '#F7F3EA', // Warm ivory section fill
        badge: {
          bg: '#E8F3DD',
          fg: '#3D7420',
        },
      },
      fontFamily: {
        sans: ['"Work Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
      },
      maxWidth: {
        container: '2000px',
        wide: '2200px',
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 23, 20, 0.04)',
        lift: '0 10px 30px -12px rgba(17, 23, 20, 0.22)',
        pop: '0 12px 40px rgba(17, 23, 20, 0.10)',
      },
      transitionTimingFunction: {
        soft: 'var(--ease-out)',
      },
      transitionDuration: {
        micro: '160ms',
        ui: '240ms',
      },
      letterSpacing: {
        tightish: '-0.02em',
      },
    },
  },
  plugins: [],
}
