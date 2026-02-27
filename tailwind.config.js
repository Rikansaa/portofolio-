module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'scroll': 'scroll 20s linear infinite',
        'scroll-reverse': 'scroll-reverse 20s linear infinite',
        'glitch': 'glitch 3s infinite',
        'electric': 'electric 2s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'scroll-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        glitch: {
          '0%, 100%': { transform: 'skew(0deg, 0deg)' },
          '25%': { transform: 'skew(2deg, 1deg)' },
          '50%': { transform: 'skew(-2deg, -1deg)' },
          '75%': { transform: 'skew(1deg, -1deg)' },
        },
        electric: {
          '0%, 100%': { opacity: 0.3, filter: 'blur(2px)' },
          '50%': { opacity: 1, filter: 'blur(0px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}