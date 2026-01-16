/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "insula-indigo": "#11001C", // The Void (Newer, darker)
        "synaptic-violet": "#8A2BE2", // Active Pathways
        "bio-teal": "#00F5DC", // Stable Data
        "cortex-silver": "#C0C0C0", // Structure
        "pink-matter": "#FF00FF", // Pathology/Alert
      },
      fontFamily: {
        mono: ['"Roboto Condensed"', "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
        xl: "24px",
      },
      boxShadow: {
        "neon-teal": "0 0 10px #00F5DC, 0 0 20px #00F5DC",
        "neon-violet": "0 0 10px #8A2BE2, 0 0 20px #8A2BE2",
      },
    },
  },
  plugins: [],
};
