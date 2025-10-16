/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        libertinus: ["Libertinus Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
