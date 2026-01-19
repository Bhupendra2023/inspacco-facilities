/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        foreground: '#252525',

        primary: '#10B981',
        'primary-foreground': '#FFFFFF',

        secondary: '#F59E0B',
        'secondary-foreground': '#000000',

        accent: '#10B981',
        'accent-foreground': '#FFFFFF',

        destructive: '#EF4444',
        'destructive-foreground': '#FFFFFF',
         muted: '#F3F4F6',
        'muted-foreground': '#6B7280',
      },
    },
  },
  plugins: [],
};
