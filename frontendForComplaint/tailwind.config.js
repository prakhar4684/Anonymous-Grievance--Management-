/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        palette: {
          deep: '#224248',    // Primary Deep Teal #224248
          medium: '#325E6A',  // Secondary Medium Teal #325E6A
          accent: '#44A1A4',  // Vibrant Cyan/Teal #44A1A4
          orange: '#FF9A00',  // Vibrant Orange/Amber #FF9A00
        },
        darkSurface: {
          950: '#081214',
          900: '#0d1d20',
          800: '#142a2e',
          700: '#1c393f',
          600: '#254a52',
        },
        brand: {
          50: '#f0f8f9',
          100: '#d7eff1',
          200: '#b2dfe3',
          300: '#7fc9cf',
          400: '#44A1A4',     // #44A1A4
          500: '#325E6A',     // #325E6A
          600: '#284c55',
          700: '#224248',     // #224248
          800: '#1a3338',
          900: '#122327',
          950: '#0a1416',
        },
        accent: {
          50: '#fff9ef',
          100: '#fff1d6',
          200: '#ffe1aa',
          300: '#ffcc73',
          400: '#FF9A00',     // #FF9A00
          500: '#e68a00',
          600: '#cc7a00',
          700: '#a36200',
          800: '#7a4900',
          900: '#523100',
        },
        status: {
          pending: '#FF9A00',
          'pending-light': '#fff4e5',
          'pending-dark': '#b36b00',
          progress: '#44A1A4',
          'progress-light': '#e8f7f8',
          'progress-dark': '#224248',
          resolved: '#10b981',
          'resolved-light': '#d1fae5',
          'resolved-dark': '#047857',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(34, 66, 72, 0.06), 0 1px 2px 0 rgba(34, 66, 72, 0.04)',
        'card': '0 4px 6px -1px rgba(34, 66, 72, 0.07), 0 2px 4px -1px rgba(34, 66, 72, 0.04)',
        'elevated': '0 10px 15px -3px rgba(34, 66, 72, 0.12), 0 4px 6px -2px rgba(34, 66, 72, 0.06)',
        'lamp-glow': '0 0 25px 8px rgba(255, 154, 0, 0.45)',
        'lamp-glow-teal': '0 0 25px 8px rgba(68, 161, 164, 0.45)',
      }
    },
  },
  plugins: [],
}
