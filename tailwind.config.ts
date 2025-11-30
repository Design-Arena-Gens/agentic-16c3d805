import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef3f2',
          100: '#fee5e2',
          200: '#fecfca',
          300: '#fcada5',
          400: '#f87e72',
          500: '#ef5844',
          600: '#dc3a26',
          700: '#b92d1c',
          800: '#99281b',
          900: '#7f271d',
        },
      },
    },
  },
  plugins: [],
};
export default config;
