import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        my_eb_theme: {
          // Midnight navy base
          navy: {
            900: '#0a1628',
            800: '#0f1f3d',
            700: '#162850',
          },
          // Dark teal accents
          teal: {
            900: '#0d3b4c',
            800: '#134a5e',
            700: '#1a5a72',
          },
          // Blue-violet gradients
          violet: {
            900: '#2e1065',
            800: '#4c1d95',
            700: '#6d28d9',
          },
          // Cosmic purple
          purple: {
            900: '#1e1b4b',
            800: '#312e81',
            700: '#4338ca',
          },
          // Soft gold accents
          gold: {
            500: '#E8C46A',
            400: '#F0D98A',
            300: '#F8E8AA',
          },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cosmic-gradient': 'linear-gradient(135deg, #0a1628 0%, #162850 50%, #1e1b4b 100%)',
        'sidebar-gradient': 'linear-gradient(180deg, #0f1f3d 0%, #0a1628 100%)',
      },
    },
  },
  plugins: [],
}
export default config
