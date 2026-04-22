/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        vanilla:   '#FDFDFD',
        espresso:  '#2D2926',
        caramel:   '#C4862B',
        'caramel-light': '#E8A94A',
        wheat:     '#E8D5B7',
        'wheat-dark': '#D4B896',
        sage:      '#8A9A5B',
        cream:     '#FAF6EE',
        'cream-dark': '#F0E8D8',
        ginger:    '#B5541B',
        cinnamon:  '#9B4520',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Lora"', 'Georgia', 'serif'],
        accent:  ['"Dancing Script"', 'cursive'],
      },
      fontSize: {
        'hero': ['clamp(3rem, 8vw, 7rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'headline': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.15' }],
        'subhead': ['clamp(1.1rem, 2vw, 1.5rem)', { lineHeight: '1.6' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '36': '9rem',
        '42': '10.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
      },
      borderRadius: {
        'organic': '30% 70% 70% 30% / 30% 30% 70% 70%',
        'blob': '60% 40% 30% 70% / 60% 30% 70% 40%',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-warm': 'pulseWarm 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%':      { transform: 'translate(-2%, -3%)' },
          '20%':      { transform: 'translate(3%, 2%)' },
          '30%':      { transform: 'translate(-1%, 4%)' },
          '40%':      { transform: 'translate(2%, -1%)' },
          '50%':      { transform: 'translate(-3%, 3%)' },
          '60%':      { transform: 'translate(1%, -2%)' },
          '70%':      { transform: 'translate(-2%, 1%)' },
          '80%':      { transform: 'translate(3%, -3%)' },
          '90%':      { transform: 'translate(-1%, 2%)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseWarm: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(196, 134, 43, 0.4)' },
          '50%':      { boxShadow: '0 0 0 12px rgba(196, 134, 43, 0)' },
        },
      },
      backgroundImage: {
        'grain-texture': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E\")",
        'caramel-gradient': 'linear-gradient(135deg, #C4862B 0%, #E8A94A 50%, #B5541B 100%)',
        'warm-gradient': 'linear-gradient(160deg, #FAF6EE 0%, #F0E8D8 100%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
