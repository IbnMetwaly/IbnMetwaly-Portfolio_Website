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
        primary: {
          50: '#E4F0EC', 100: '#C8E1DC', 400: '#73C5BE',
          500: '#1F8B8B', 600: '#116969', 900: '#1A2744',
        },
        accent: {
          50: '#F8EDDC', 100: '#EED9B8', 400: '#E6AE65',
          500: '#C68B3E', 600: '#976326', 700: '#81521E',
          800: '#70471C', 900: '#593914',
        },
        neutral: {
          50: '#F7F5F0', 100: '#EEECE6', 200: '#D6D8DF',
          300: '#C4C9D2', 500: '#68728A', 700: '#42516C',
          800: '#233351', 900: '#2C3349',
        },
        semantic: {
          success: '#116969',
          error: '#B03A3A',
          warning: '#C68B3E',
          info: '#1F8B8B',
        },
        background: {
          light: {
            page: '#F7F5F0',
            surface: '#F7F5F0',
            elevated: '#EEECE6',
          },
          dark: {
            page: '#1A2744',
            surface: '#233351',
            elevated: '#2C3C58',
          },
        },
      },
      fontFamily: {
        arabic: ['IBM Plex Sans Arabic', 'Noto Sans Arabic', 'Almarai', 'sans-serif'],
        latin: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        hero: ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-mobile': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        h1: ['56px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'h1-mobile': ['36px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        h2: ['40px', { lineHeight: '1.3' }],
        'h2-mobile': ['28px', { lineHeight: '1.3' }],
        h3: ['28px', { lineHeight: '1.3' }],
        'h3-mobile': ['24px', { lineHeight: '1.3' }],
        'body-large': ['20px', { lineHeight: '1.7' }],
        body: ['16px', { lineHeight: '1.6' }],
        small: ['14px', { lineHeight: '1.5' }],
        caption: ['12px', { lineHeight: '1.4', letterSpacing: '0.01em' }],
      },
      spacing: {
        xs: '8px',
        sm: '16px',
        md: '24px',
        lg: '32px',
        xl: '48px',
        '2xl': '64px',
        '3xl': '96px',
        '4xl': '128px',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        'sm-light': '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        'md-light': '0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
        'lg-light': '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
        'xl-light': '0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)',
        'sm-dark': '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        'md-dark': '0 4px 6px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.2)',
      },
      transitionDuration: {
        fast: '200ms',
        normal: '250ms',
        slow: '300ms',
        counter: '2000ms',
      },
      maxWidth: {
        container: '1400px',
      },
    },
  },
  plugins: [],
}
