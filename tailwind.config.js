/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        imwa: {
          gold: '#C89D6F',          // Logo beige/tan
          'gold-light': '#D9B58A',

          earth: '#334A78',         // Primary navy blue
          'earth-light': '#4A6396',

          green: '#F50012',         // Flame red accent
          'green-light': '#FF4D5A',

          cream: '#F8F5F0',
          sand: '#EDE0C8',

          charcoal: '#1F2937',
          'charcoal-mid': '#374151',

          muted: '#6B7280',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
