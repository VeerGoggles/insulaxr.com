/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        insula: {
          // The "Void" - optimized for OLED VR smear reduction
          depth: "#1A1F3C",

          // "Synaptic Violet" - Primary Action / Processing
          primary: "#6C5CE7",

          // "Bio-Teal" - Success / Relief / Stability
          accent: "#00B894",

          // "Cortex Silver" - UI Structure / Text
          silver: "#DFE6E9",

          // "Pink Matter" - Alert / Tremor High Amplitude
          alert: "#FD79A8",

          // Darker shade for UI element backgrounds
          surface: "#13172d",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Roboto", "sans-serif"],
      },
      backgroundImage: {
        "neuro-gradient":
          "radial-gradient(circle at center, #2d3455 0%, #1A1F3C 100%)",
      },
      boxShadow: {
        "glow-primary": "0 0 20px rgba(108, 92, 231, 0.3)",
        "glow-accent": "0 0 20px rgba(0, 184, 148, 0.3)",
      },
    },
  },
};
