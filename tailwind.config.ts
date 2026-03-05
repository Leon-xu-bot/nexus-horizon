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
        background: '#0B0C15',
        surface: '#151725',
        primary: '#00F0FF',
        secondary: '#7000FF',
        accent: '#FF00AA',
        text: '#FFFFFF',
        muted: '#8B9BB4',
      },
    },
  },
  plugins: [],
};
export default config;