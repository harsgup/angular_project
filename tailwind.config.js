/** @type {import('tailwindcss').Config} */
// --- THIS LINE IS REQUIRED ---
const defaultTheme = require('tailwindcss/defaultTheme');
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
      // 1. === COLOR PALETTE ===
      // We add all the colors we found in the design.
      // You can then use them like: bg-primary-dark, text-accent
        'primary': {
          'light-blue': 'rgba(0, 184, 218, 1)', // Lighter blue
          'blue': 'rgba(0, 81, 206, 1)', // Main brand blue section
          'dark-blue': 'rgba(0, 58, 148, 1)' // Dark blue for sections 
        },
        'accent': {
          'Default': 'rgba(0, 184, 218, 1)', // The teal/cyan color-for section
        },
        'text': {
          'black-primary': 'rgba(40, 40, 40, 1)',   // Dark, almost black 
          'black-secondary': 'rgba(118, 118, 118, 1)', // Medium gray
          'white': '255, 255, 255, 1' // Pure white
        },
        'bg': {
          'card': 'rgba(0, 184, 218, 1)', // Light gray for cards (replace with real hex code)
        }
      },
      safelist:['font-graphik',],

      // 2. === FONT FAMILY ===
      // We add the custom font(s) from the design.
      // You'll need to import 'Poppins' in your main 'styles.css' file.
      // Then you can use it like: font-sans
      fontFamily: {
        gfontFamily: {
        // Adds 'font-graphik' class
        'graphik': ['Graphik', ...defaultTheme.fontFamily.sans],
        'poppins': ['Poppins', 'sans-serif'], // Adds 'font-poppins' class
        },
      },

      // 3. === BORDER RADIUS ===
      // Adds custom names for your specific border radius values.
      // You can use them like: rounded-card, rounded-button
      borderRadius: {
        'card': '1rem',    // 16px (replace with real value)
        'button': '0.5rem', // 8px (replace with real value)
      },

      // 4. === SPACING (Optional, but good practice) ===
      // If you find you use 24px/48px/96px for section padding a lot,
      // you can add them here.
      // spacing: {
      //   'section-py': '6rem', // e.g., 96px for vertical padding
      // },

      // 5. === CONTAINER (Recommended) ===
      // This sets the default horizontal padding for your centered containers.
      container: {
        center: true,
        padding: '1rem', // Default 16px padding
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },
    },
  },
  plugins: [],
}