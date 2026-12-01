
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: "#F0FDE4",
        teal: "#004741",
        coral: "#FD1843",
      },
    },
  },
  plugins: [],
};
